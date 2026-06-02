export async function getAccessToken({ authCode, verifCode }) {
  const parameters = `client_id=${process.env.CLIENTID}&code=${authCode}&grant_type=authorization_code&redirect_uri=REDIRECT_URI&code_verifier=${verifCode}`;

  const url = "https://gitlab.example.com/oauth/token";
  try {
    const response = await fetch(url, {
      method: "POST",
      body: parameters,
    });

    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}

export async function getAccessTokenFromRefreshToken({
  refreshToken,
  redirectUri,
}) {
  const parameters = `'client_id=${process.env.CLIENTID}&refresh_token=${refreshToken}&grant_type=refresh_token&redirect_uri=${redirectUri}'`;

  const url = "https://gitlab.example.com/oauth/token";
  try {
    const response = await fetch(url, {
      method: "POST",
      body: parameters,
    });

    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}
