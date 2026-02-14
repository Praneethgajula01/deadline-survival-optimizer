import { useState, useEffect, useMemo, useRef } from 'react';
import HeroSection from './components/HeroSection';
import Header from './components/Header';
import AssignmentForm from './components/AssignmentForm';
import AssignmentList from './components/AssignmentList';
import OverloadDetector from './components/OverloadDetector';
import SurvivalPlan from './components/SurvivalPlan';
import StudyHoursInput from './components/StudyHoursInput';
import ProgressOverview from './components/ProgressOverview';
import {
  rankAssignments,
  detectOverload,
  generateSurvivalPlan,
} from './utils/calculations';
import {
  loadAssignments,
  saveAssignments,
  loadStudyHours,
  saveStudyHours,
} from './utils/storage';

function App() {
  // State initialization
  const [assignments, setAssignments] = useState(() => loadAssignments());
  const [studyHours, setStudyHours] = useState(() => loadStudyHours());
  const [showConfetti, setShowConfetti] = useState(false);

  // Ref for smooth scrolling
  const dashboardRef = useRef(null);

  // Persistence effects
  useEffect(() => {
    saveAssignments(assignments);
  }, [assignments]);

  useEffect(() => {
    saveStudyHours(studyHours);
  }, [studyHours]);

  // Derived state (calculations)
  const rankedAssignments = useMemo(() => {
    return rankAssignments(assignments);
  }, [assignments]);

  const overloadAnalysis = useMemo(() => {
    return detectOverload(assignments, studyHours);
  }, [assignments, studyHours]);

  const survivalPlan = useMemo(() => {
    return generateSurvivalPlan(rankedAssignments, studyHours);
  }, [rankedAssignments, studyHours]);

  // Handlers
  const handleAddAssignment = (newAssignment) => {
    setAssignments((prev) => [...prev, newAssignment]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleDeleteAssignment = (id) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleStudyHoursChange = (hours) => {
    setStudyHours(hours);
  };

  const scrollToDashboard = () => {
    dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection onStart={scrollToDashboard} />

      {/* Dashboard Section */}
      <div ref={dashboardRef} className="bg-transparent min-h-screen">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20 pt-10">
          <Header assignmentCount={assignments.length} />

          <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Left Column: Input & Controls (LG: 4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              <AssignmentForm onAdd={handleAddAssignment} />

              <StudyHoursInput
                studyHours={studyHours}
                onChange={handleStudyHoursChange}
                assignments={rankedAssignments}
              />

              <ProgressOverview
                assignments={rankedAssignments}
                plan={survivalPlan}
              />
            </div>

            {/* Right Column: Dashboard & Plan (LG: 8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Top Row: Analysis & List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                  {/* Overload Detector takes full width of its container */}
                  <OverloadDetector analysis={overloadAnalysis} />
                </div>

                <div className="md:row-span-2">
                  <AssignmentList
                    assignments={rankedAssignments}
                    onDelete={handleDeleteAssignment}
                  />
                </div>
              </div>

              {/* Full Width: Survival Plan */}
              {assignments.length > 0 && (
                <div className="animate-fade-in-up">
                  <SurvivalPlan plan={survivalPlan} />
                </div>
              )}
            </div>
          </main>

          {/* Footer */}
          <footer className="mt-20 text-center text-black font-semibold text-sm pb-8 border-t-2 border-black pt-8">
            <p>© {new Date().getFullYear()} Deadline Survival Optimizer. Stay focused.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
