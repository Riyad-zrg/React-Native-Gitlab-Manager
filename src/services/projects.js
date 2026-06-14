export async function getProject() {
  const url = "https://iut-info.univ-reims.fr/gitlab/api/v4/projects";
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "PRIVATE-TOKEN": process.env.EXPO_PUBLIC_CLIENT_ID,
      },
    });

    if (!response.ok) {
      throw new Error(`Statut de réponse : ${response.status}`);
    }

    const resultat = await response.json();
    return response;
  } catch (err) {
    console.error(err.message);
  }
}

export async function getProjectDetails({ id }) {
  const url = `https://iut-info.univ-reims.fr/gitlab/api/v4/projects/${id}`;
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "PRIVATE-TOKEN": process.env.EXPO_PUBLIC_CLIENT_ID,
      },
    });

    if (!response.ok) {
      throw new Error(`Statut de réponse : ${response.status}`);
    }

    const resultat = await response.json();
    return response;
  } catch (err) {
    console.error(err.message);
  }
}

export async function getUser(accessToken) {
  const url = `https://iut-info.univ-reims.fr/gitlab/api/v4/user`;
  const bearer = "Bearer " + accessToken;
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: bearer,
      },
    });

    if (!response.ok) {
      throw new Error(`Statut de réponse : ${response.status}`);
    }

    const resultat = await response.json();
    return resultat;
  } catch (err) {
    console.error(err.message);
  }
}
