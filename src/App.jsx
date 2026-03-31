import { useState } from "react";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Preview from "./components/Preview";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [generalData, setGeneralData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    summary: "",
  });

  const [educationData, setEducationData] = useState([
    { id: Date.now(), school: "", degree: "", date: "", cgpa: "" },
  ]);

  const [experienceData, setExperienceData] = useState([
    {
      id: Date.now() + 1,
      company: "",
      position: "",
      duration: "",
      description: "",
    },
  ]);

  const [projectsData, setProjectsData] = useState([
    {
      id: Date.now() + 2,
      title: "",
      tech: "",
      description: "",
    },
  ]);

  const [savedData, setSavedData] = useState(null);

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    setSavedData({
      general: generalData,
      education: educationData,
      experience: experienceData,
      projects: projectsData,
    });
  };

  const handleEdit = () => {
    setSavedData(null);
    setStep(1);
  };

  return (
    <div className="app-container">
      {savedData ? (
        <Preview data={savedData} onEdit={handleEdit} />
      ) : (
        <>
          {step === 1 && (
            <GeneralInfo
              formData={generalData}
              setFormData={setGeneralData}
            />
          )}

          {step === 2 && (
            <Education
              formData={educationData}
              setFormData={setEducationData}
            />
          )}

          {step === 3 && (
            <Experience
              formData={experienceData}
              setFormData={setExperienceData}
            />
          )}

          {step === 4 && (
            <Projects
              formData={projectsData}
              setFormData={setProjectsData}
            />
          )}

          <div className="form-navigation">
            {step > 1 && (
              <button type="button" onClick={handleBack}>
                Back
              </button>
            )}

            {step < 4 ? (
              <button type="button" onClick={handleNext}>
                Next
              </button>
            ) : (
              <button type="button" onClick={handleSubmit}>
                Submit
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;