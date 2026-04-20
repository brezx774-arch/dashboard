const API_BASE = "http://localhost:4000";

export async function getMe(apiKey: string) {
  const res = await fetch(API_BASE + "/api/me", {
    headers: {
      Authorization: "Bearer " + apiKey
    }
  });

  return res.json();
}

export async function testIp(domain: string, apiKey: string) {
  const res = await fetch(
    API_BASE + "/api/ip?domain=" + domain,
    {
      headers: {
        Authorization: "Bearer " + apiKey
      }
    }
  );

  return res.json();
}
