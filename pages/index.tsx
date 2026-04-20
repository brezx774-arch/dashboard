import { useEffect, useState } from "react";

type User = {
  email: string;
  apiKey: string;
  plan: string;
  usage: number;
};

const API = "http://localhost:4000";
const TOKEN = "sk_live_test"; // 🔥 hard guaranteed

export default function Home() {
  const [data, setData] = useState<User | null>(null);
  const [result, setResult] = useState<any>(null);
  const [domain, setDomain] = useState("");

  useEffect(() => {
    fetch(API + "/api/me", {
      headers: {
        Authorization: "Bearer " + TOKEN
      }
    })
      .then(r => r.json())
      .then(json => {
        console.log("ME:", json);
        setData(json);
      })
      .catch(console.log);
  }, []);

  const test = async () => {
    const res = await fetch(API + "/api/ip?domain=" + domain, {
      headers: {
        Authorization: "Bearer " + TOKEN
      }
    });

    const json = await res.json();
    console.log("IP:", json);

    setResult(json);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>TraceQube Dashboard</h1>

      <p>Plan: {data?.plan ?? "loading..."}</p>
      <p>Requests: {data?.usage ?? 0}</p>
      <p>API Key: {data?.apiKey ?? "loading..."}</p>

      <input
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        placeholder="google.com"
      />

      <button onClick={test}>Test API</button>

      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
