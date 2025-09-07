// import Image from "next/image";
export default function HomePage() {
  return (
    <main className="home">
      <section className="hero">
        {/* <Image className="robot" src="/robot.jpeg" alt="ROBOT" width={220} height={220} /> */}
        <h1>Welcome to Windsurf Dashboard</h1>
        <p>Sign in to continue and explore your dashboard features.</p>
        {/* <div className="buttons">
          <a href="/login" className="btn btn-outline">
            Login
          </a>
          <a href="/register" className="btn btn-outline">
            Register
          </a>
        </div> */}
      </section>
    </main>
  );
}
