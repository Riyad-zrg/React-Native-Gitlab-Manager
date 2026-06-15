export async function getProjects(accessToken) {
  const url = "https://iut-info.univ-reims.fr/gitlab/api/v4/projects";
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

export async function getProjectDetails({ accessToken, id }) {
  const url = `https://iut-info.univ-reims.fr/gitlab/api/v4/projects/${id}`;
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

export async function deleteProject({ accessToken, id }) {
  const url = `https://iut-info.univ-reims.fr/gitlab/api/v4/projects/${id}`;
  const bearer = "Bearer " + accessToken;
  try {
    const response = await fetch(url, {
      method: "DELETE",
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
