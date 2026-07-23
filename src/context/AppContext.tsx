import React, { createContext, useContext, useState, useEffect } from 'react';
import { Question, DownloadItem } from '../types';
import { INITIAL_QUESTIONS, MOCK_DOWNLOAD_HISTORY } from '../data/mockData';

interface AppContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedQuestion: Question | null;
  setSelectedQuestion: (q: Question | null) => void;
  viewQuestionDetails: (q: Question) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  questions: Question[];
  addQuestions: (newQs: Question[]) => void;
  toggleBookmark: (id: string) => void;
  deleteQuestion: (id: string) => void;
  clearAllQuestions: () => void;
  downloadHistory: DownloadItem[];
  addDownloadItem: (item: DownloadItem) => void;
  downloadJson: (questionsToDownload: Question[], customFilename?: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notification: string | null;
  showNotification: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(INITIAL_QUESTIONS[0]);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('auto_pqg_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });
  const [questions, setQuestions] = useState<Question[]>(() => {
    const saved = localStorage.getItem('auto_pqg_questions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_QUESTIONS;
  });
  const [downloadHistory, setDownloadHistory] = useState<DownloadItem[]>(() => {
    const saved = localStorage.getItem('auto_pqg_download_history');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return MOCK_DOWNLOAD_HISTORY;
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('auto_pqg_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('auto_pqg_questions', JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem('auto_pqg_download_history', JSON.stringify(downloadHistory));
  }, [downloadHistory]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  const viewQuestionDetails = (q: Question) => {
    setSelectedQuestion(q);
    setActiveTab('details');
  };

  const addQuestions = (newQs: Question[]) => {
    setQuestions(prev => [...newQs, ...prev]);
    showNotification(`Successfully added ${newQs.length} new question(s) to the database!`);
  };

  const toggleBookmark = (id: string) => {
    setQuestions(prev => prev.map(q => {
      if (q.id === id) {
        const updated = !q.isBookmarked;
        showNotification(updated ? 'Added to Bookmarks' : 'Removed from Bookmarks');
        return { ...q, isBookmarked: updated };
      }
      return q;
    }));
    if (selectedQuestion && selectedQuestion.id === id) {
      setSelectedQuestion(prev => prev ? { ...prev, isBookmarked: !prev.isBookmarked } : null);
    }
  };

  const deleteQuestion = (id: string) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
    showNotification('Question removed from database');
    if (selectedQuestion?.id === id) {
      setSelectedQuestion(null);
    }
  };

  const clearAllQuestions = () => {
    setQuestions([]);
    showNotification('Question database cleared');
  };

  const addDownloadItem = (item: DownloadItem) => {
    setDownloadHistory(prev => [item, ...prev]);
  };

  const downloadJson = (questionsToDownload: Question[], customFilename?: string) => {
    if (questionsToDownload.length === 0) {
      showNotification('No questions selected for download.');
      return;
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questionsToDownload, null, 2));
    const downloadAnchor = document.createElement('a');
    const filename = customFilename || `PQG_Questions_Export_${new Date().toISOString().slice(0, 10)}.json`;
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    // Log to Download History
    const now = new Date();
    const formattedDate = `${now.toISOString().slice(0, 10)} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const fileSizeKb = (JSON.stringify(questionsToDownload).length / 1024).toFixed(1);

    const historyRecord: DownloadItem = {
      id: `dl-${Date.now()}`,
      fileName: filename,
      date: formattedDate,
      fileSize: `${fileSizeKb} KB`,
      questionCount: questionsToDownload.length,
      format: 'JSON',
      category: questionsToDownload.length === 1 ? questionsToDownload[0].category : 'Batch Export',
      status: 'Completed'
    };

    addDownloadItem(historyRecord);
    showNotification(`Downloaded ${questionsToDownload.length} question(s) as JSON!`);
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      selectedQuestion,
      setSelectedQuestion,
      viewQuestionDetails,
      darkMode,
      toggleDarkMode,
      questions,
      addQuestions,
      toggleBookmark,
      deleteQuestion,
      clearAllQuestions,
      downloadHistory,
      addDownloadItem,
      downloadJson,
      searchQuery,
      setSearchQuery,
      notification,
      showNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
