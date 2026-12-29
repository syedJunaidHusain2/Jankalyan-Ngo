import "./styles.scss";

export default function FooterEnd() {
  const year = new Date().getFullYear();

  return (
    <div className="footer-end-bar">
      <div className="footer-end-inner max-width">
        <span>U.P. Reg. No. 97AL39100</span>
        <p>© 2016–{year} इलाहाबाद जन कल्याण समिति • All rights reserved.</p>
      </div>
    </div>
  );
}
