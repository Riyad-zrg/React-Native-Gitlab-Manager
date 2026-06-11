export async function getAccessToken({ authCode, verifCode }) {
  const parameters = `client_id=${process.env.EXPO_PUBLIC_CLIENT_ID}&code=${authCode}&grant_type=authorization_code&redirect_uri=REDIRECT_URI&code_verifier=${verifCode}`;

  const url = "https://iut-info.univ-reims.fr/gitlab/oauth/token";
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
  const parameters = `'client_id=${process.env.EXPO_PUBLIC_CLIENT_ID}&refresh_token=${refreshToken}&grant_type=refresh_token&redirect_uri=${redirectUri}'`;

  const url = "https://iut-info.univ-reims.fr/gitlab/oauth/token";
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
