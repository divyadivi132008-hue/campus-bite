import { useState } from "react";
import { Coffee, User, IdCard, Mail, Lock, ShieldCheck } from "lucide-react";
import logBg from "./assets/Log.jpg";
import "./Loginpage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const USERS_KEY = "campusbite_users_v1";
const STAFF_PIN = "1234";

function isValidGmail(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return /^[a-z0-9._%+-]+@gmail\.com$/.test(normalized);
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

async function triggerEmailNotification(payload) {
  try {
    const res = await fetch(`${API_URL}/api/auth/notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) return { sent: false, mode: "local" };
    return await res.json();
  } catch {
    return { sent: false, mode: "local" };
  }
}

export default function Loginpage({ initialMode = "register", onAuthSuccess }) {
  const [pg, setPg] = useState(initialMode);
  const [roleTab, setRoleTab] = useState("student"); // "student" | "staff"
  const [submitting, setSubmitting] = useState(false);

  // Register state
  const [name, setName] = useState("");
  const [registerNo, setRegisterNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login state
  const [loginName, setLoginName] = useState("");
  const [loginRegisterNo, setLoginRegisterNo] = useState("");
  const [staffPin, setStaffPin] = useState("");

  const register = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanReg = registerNo.trim().toUpperCase();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanReg || !cleanEmail || !password.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (!isValidGmail(cleanEmail)) {
      alert("Please enter a valid Gmail address (@gmail.com) to register");
      return;
    }

    if (roleTab === "staff" && staffPin.trim() !== STAFF_PIN) {
      alert("Invalid Staff PIN. Use demo PIN 1234.");
      return;
    }

    const users = readUsers();
    if (users.some((u) => u.email === cleanEmail || u.registerNo === cleanReg)) {
      alert("Already registered! Please go to Login.");
      setLoginName(cleanName);
      setLoginRegisterNo(cleanReg);
      setPg("login");
      return;
    }

    const newUser = {
      name: cleanName,
      registerNo: cleanReg,
      email: cleanEmail,
      password,
      role: roleTab,
      emailNotifications: true
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

    setSubmitting(true);
    const notifyRes = await triggerEmailNotification({
      event: "register",
      name: newUser.name,
      registerNo: newUser.registerNo,
      email: newUser.email,
      role: newUser.role
    });
    setSubmitting(false);

    alert(
      notifyRes?.sent
        ? `Registration Successful! Notification email sent to ${cleanEmail}.`
        : `Registration Successful! Notification queued for ${cleanEmail}.`
    );

    setName("");
    setRegisterNo("");
    setEmail("");
    setPassword("");
    setStaffPin("");
    onAuthSuccess(newUser);
  };

  const login = async (e) => {
    e.preventDefault();
    const cleanLoginName = loginName.trim().toLowerCase();
    const cleanLoginReg = loginRegisterNo.trim().toUpperCase();

    if (!cleanLoginName || !cleanLoginReg) {
      alert("Please enter Name and Register/Staff Number");
      return;
    }

    if (roleTab === "staff" && staffPin.trim() !== STAFF_PIN) {
      alert("Invalid Staff PIN. Use demo PIN 1234.");
      return;
    }

    const users = readUsers();
    const matched = users.find(
      (u) =>
        String(u.name || "").trim().toLowerCase() === cleanLoginName &&
        String(u.registerNo || "").trim().toUpperCase() === cleanLoginReg
    );

    // Staff demo login-க்கு registered list-ல இல்லாட்டாலும் PIN சரியா இருந்தா allow பண்ணலாம்
    if (!matched && roleTab !== "staff") {
      if (!users.length) {
        alert("Please register first");
        setPg("register");
      } else {
        alert("Name or Register Number does not match registered details");
      }
      return;
    }

    const activeProfile = {
      ...(matched || {
        name: loginName.trim(),
        registerNo: cleanLoginReg,
        email: "campuseats@college.edu"
      }),
      role: roleTab,
      emailNotifications: true
    };

    setSubmitting(true);
    const notifyRes = await triggerEmailNotification({
      event: "login",
      name: activeProfile.name,
      registerNo: activeProfile.registerNo,
      email: activeProfile.email,
      role: activeProfile.role
    });
    setSubmitting(false);

    alert(
      notifyRes?.sent
        ? `Login Successful! Notification email sent to ${activeProfile.email}.`
        : `Login Successful (${roleTab.toUpperCase()}).`
    );

    setLoginName("");
    setLoginRegisterNo("");
    setStaffPin("");
    onAuthSuccess(activeProfile);
  };

  return (
    <div className="cb-cafe-auth" key={`${pg}-${roleTab}`}>
      <div
        className="cb-bg-photo"
        style={{ backgroundImage: `url("${logBg}")` }}
        aria-hidden="true"
      />
      <div className="cb-coffee-shade" aria-hidden="true" />

      <form
        className="cb-cafe-container cb-arrive-card"
        onSubmit={pg === "register" ? register : login}
      >
        <div className="cb-cafe-header cb-arrive-item cb-d1">
          <div className="cb-cafe-title-row">
            <h1>CampusBite</h1>
            <span className="cb-coffee-inline" aria-hidden="true">
              <Coffee size={24} strokeWidth={2.2} />
            </span>
          </div>
          <p>SMART CANTEEN &amp; CAFE</p>
        </div>

        <div className="cb-role-switch cb-arrive-item cb-d1" role="tablist">
          <button
            type="button"
            className={roleTab === "student" ? "role-pill active" : "role-pill"}
            onClick={() => setRoleTab("student")}
          >
            Student Login
          </button>
          <button
            type="button"
            className={roleTab === "staff" ? "role-pill active" : "role-pill"}
            onClick={() => setRoleTab("staff")}
          >
            Staff Login
          </button>
        </div>

        {pg === "register" ? (
          <>
            <div className="cb-cafe-field cb-arrive-item cb-d2">
              <label>Full Name</label>
              <div className="cb-cafe-box">
                <User size={16} />
                <input
                  type="text"
                  required
                  placeholder="Enter Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="cb-cafe-field cb-arrive-item cb-d3">
              <label>{roleTab === "staff" ? "Staff ID" : "Register Number"}</label>
              <div className="cb-cafe-box">
                <IdCard size={16} />
                <input
                  type="text"
                  required
                  placeholder={roleTab === "staff" ? "e.g. STAFF01" : "e.g. 23AD042"}
                  value={registerNo}
                  onChange={(e) => setRegisterNo(e.target.value)}
                />
              </div>
            </div>

            <div className="cb-cafe-field cb-arrive-item cb-d4">
              <label>Gmail Address</label>
              <div className="cb-cafe-box">
                <Mail size={16} />
                <input
                  type="email"
                  required
                  placeholder="Enter Gmail (@gmail.com)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="cb-cafe-field cb-arrive-item cb-d5">
              <label>Password</label>
              <div className="cb-cafe-box">
                <Lock size={16} />
                <input
                  type="password"
                  required
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="cb-cafe-field cb-arrive-item cb-d2">
              <label>Name</label>
              <div className="cb-cafe-box">
                <User size={16} />
                <input
                  type="text"
                  required
                  placeholder={roleTab === "staff" ? "Enter Staff Name" : "Enter Registered Name"}
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                />
              </div>
            </div>

            <div className="cb-cafe-field cb-arrive-item cb-d3">
              <label>{roleTab === "staff" ? "Staff ID" : "Register Number"}</label>
              <div className="cb-cafe-box">
                <IdCard size={16} />
                <input
                  type="text"
                  required
                  placeholder={roleTab === "staff" ? "e.g. STAFF01" : "e.g. 23AD042"}
                  value={loginRegisterNo}
                  onChange={(e) => setLoginRegisterNo(e.target.value)}
                />
              </div>
            </div>
          </>
        )}

        {roleTab === "staff" && (
          <div className="cb-cafe-field cb-arrive-item cb-d5">
            <label>Staff PIN (Demo: {STAFF_PIN})</label>
            <div className="cb-cafe-box">
              <ShieldCheck size={16} />
              <input
                type="password"
                required
                placeholder="Enter Staff PIN"
                value={staffPin}
                onChange={(e) => setStaffPin(e.target.value)}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="cb-cafe-submit cb-arrive-item cb-d6"
          disabled={submitting}
        >
          {submitting
            ? "Sending Notification..."
            : pg === "register"
              ? `Register as ${roleTab === "staff" ? "Staff" : "Student"}`
              : `Login as ${roleTab === "staff" ? "Staff" : "Student"}`}
        </button>

        <div className="cb-cafe-switch cb-arrive-item cb-d6">
          {pg === "register" ? (
            <>
              <span>Already Registered?</span>
              <button type="button" onClick={() => setPg("login")}>
                Go to Login
              </button>
            </>
          ) : (
            <>
              <span>New User?</span>
              <button type="button" onClick={() => setPg("register")}>
                Register
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}