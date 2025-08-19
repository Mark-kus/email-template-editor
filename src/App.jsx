import DeleteModal from "./components/DeleteModal";
import EmailTemplateFiller from "./components/EmailTemplateFiller";
import EmailTemplateModal from "./components/EmailTemplateModal";
import TemplateTabs from "./components/TemplateTabs";
import { useState, useEffect } from "react";

const saveUserData = (lastTemplateIndex, templates) => {
  localStorage.setItem(
    "email-template-editor",
    JSON.stringify({
      lastTemplateIndex,
      templates,
    }),
  );
};

const getUserData = () => {
  const jsonParsed = JSON.parse(localStorage.getItem("email-template-editor"));
  if (jsonParsed) {
    return jsonParsed;
  }
  return {
    lastTemplateIndex: 0,
    templates: [],
  };
};

const dictionary = {
    "navigation": {
      "addTemplate": "Add Template"
    },
    "deleteModal": {
      "prompt": "Are you sure you want to delete this template?",
      "cancel": "Cancel",
      "delete": "Delete"
    },
    "editor": {
      "languages": {
        "es": "Spanish",
        "en": "English",
        "pt": "Portuguese"
      },
      "genders": {
        "m": "Masculine",
        "f": "Femenine"
      },
      "actions": {
        "save": "Save",
        "cancel": "Cancel"
      },
      "noFields": "No fields to load",
      "preview": "Preview",
      "addModal": {
        "title": "Add Template",
        "templateName": "Template Name",
        "templateContent": "Email Template",
        "templateContentPlaceholder": "Hello [name]. This will produce an input field for the variable 'name'.",
        "cancel": "Cancel",
        "save": "Save"
      }
    }
  };

const App = () => {
  const [templates, setTemplates] = useState([]);
  const [currentTemplateIndex, setCurrentTemplateIndex] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const deleteTemplate = () => {
    const newTemplates = templates.filter(
      (_, index) => index !== currentTemplateIndex,
    );
    const lastTemplateIndex = newTemplates.length - 1;
    setTemplates(newTemplates);
    setCurrentTemplateIndex(lastTemplateIndex);
    setShowDeleteModal(false);
    saveUserData(lastTemplateIndex, newTemplates);
  };

  const loadTemplate = (index) => {
    setCurrentTemplateIndex(index);
  };

  const saveTemplates = (newTemplates) => {
    const lastTemplateIndex = newTemplates.length - 1;
    setTemplates(newTemplates);
    saveUserData(lastTemplateIndex, newTemplates);
    setCurrentTemplateIndex(lastTemplateIndex);
    setShowAddModal(false);
  };

  useEffect(() => {
    const { templates, lastTemplateIndex } = getUserData();
    if (templates) {
      setTemplates(templates);
      loadTemplate(lastTemplateIndex);
    }
  }, []);

  const selectedTemplate =
    currentTemplateIndex !== null ? templates[currentTemplateIndex] : null;

  return (
    <div className="flex min-h-screen flex-col bg-orange-200 p-5 text-gray-900 md:flex-row dark:bg-gray-900 dark:text-white">
      <TemplateTabs
        currentTemplateIndex={currentTemplateIndex}
        setCurrentTemplateIndex={loadTemplate}
        setShowAddModal={setShowAddModal}
        templates={templates}
        dictionary={dictionary.navigation}
      />

      {selectedTemplate && (
        <EmailTemplateFiller
          selectedTemplate={selectedTemplate}
          setShowAddModal={setShowAddModal}
          setShowDeleteModal={setShowDeleteModal}
          dictionary={dictionary.editor}
        />
      )}

      {showAddModal && (
        <EmailTemplateModal
          saveTemplates={saveTemplates}
          templates={templates}
          selectedTemplate={selectedTemplate}
          dictionary={dictionary.editor}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          setShowDeleteModal={setShowDeleteModal}
          deleteTemplate={deleteTemplate}
          dictionary={dictionary.deleteModal}
        />
      )}
    </div>
  );
};

export default App;
