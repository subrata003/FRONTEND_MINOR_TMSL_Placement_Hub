
const APPLICATION_KEY = "placementHubApplications";

// Convert uploaded files into Base64 so they can be stored.
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve(null);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => resolve({
      name: file.name,
      type: file.type,
      data: reader.result,
    });

    reader.onerror = () => reject(
      new Error("Unable to read uploaded file")
    );

    reader.readAsDataURL(file);
  });
};

// Get all applications
export const getApplications = () => {
  try {
    return JSON.parse(
      localStorage.getItem(APPLICATION_KEY) || "[]"
    );
  } catch {
    return [];
  }
};

// Save a new application
export const saveApplication = (application) => {
  const applications = getApplications();

  applications.push(application);

  localStorage.setItem(
    APPLICATION_KEY,
    JSON.stringify(applications)
  );

  return applications;
};
