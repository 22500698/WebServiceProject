import { useEffect, useRef } from "react";
import axios from "axios";
import { API_URL, login } from "../api";

function LoginPage() {
  const googleBtn = useRef(null);

  useEffect(() => {
    if (!window.google) {
      return;
    }
    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: (res) => {
        axios
          .post(API_URL + "/api/user/google", { credential: res.credential })
          .then((r) => {
            login(r.data);
            window.location.href = "/";
          })
          .catch((e) => alert(e.response?.data?.message || "구글 로그인에 실패했습니다."));
      },
    });
    window.google.accounts.id.renderButton(googleBtn.current, { theme: "outline", size: "large" });
  }, []);

  const demoLogin = () => {
    axios
      .post(API_URL + "/api/user/demo")
      .then((r) => {
        login(r.data);
        window.location.href = "/";
      })
      .catch((e) => alert(e.response?.data?.message || "시연용 계정 로그인에 실패했습니다."));
  };

  return (
    <div className="login-page">
      <h1>모의 수강신청 사이트</h1>
      <p className="sub">실제 수강신청 전에 미리 연습해 보세요</p>

      <div className="login-cards">
        <div className="login-card">
          <h2>로그인</h2>
            <p>수강신청 연습, 최근 수강 결과, 기록 조회</p>
          <div ref={googleBtn} />
          <button className="btn btn-light demo-btn" onClick={demoLogin}>
            시연용 계정으로 둘러보기
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
