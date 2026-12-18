import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './Layout';
import HarmonyResonance from './pages/HarmonyResonance';
import LearningHome from './pages/LearningHome';
import DimensionScenarios from './pages/DimensionScenarios';
import ScenarioDetail from './pages/ScenarioDetail';
import JourneyView from './pages/JourneyView';
import JourneyReflection from './pages/JourneyReflection';
import ExplorationFlow from './pages/ExplorationFlow';
import InkJourney from './pages/InkJourney';
import LearningArchive from './pages/LearningArchive';
import Login from './pages/Login';
import MeditationHome from './pages/MeditationHome';
import MeditationDimension from './pages/MeditationDimension';
import MeditationSubtask from './pages/MeditationSubtask';
import MeditationCombinations from './pages/MeditationCombinations';
import MeditationCombination from './pages/MeditationCombination';
import MeditationGroupPractice from './pages/MeditationGroupPractice';
import HarvestView from './pages/HarvestView';
import MeditationReflection from './pages/MeditationReflection';
import Profile from './pages/Profile';
import SleepHome from './pages/SleepHome';
import SleepBasic from './pages/SleepBasic';
import SleepAdvanced from './pages/SleepAdvanced';
import SleepOrientation from './pages/SleepOrientation';
import SleepReflection from './pages/SleepReflection';
import EatingHome from './pages/EatingHome';
import DinnerSolution from './pages/DinnerSolution';
import BreakfastDinnerSolution from './pages/BreakfastDinnerSolution';
import AdvancedSolution from './pages/AdvancedSolution';
import ChallengeSolution from './pages/ChallengeSolution';
import ChallengeHub from './pages/ChallengeHub';
import EatingReflection from './pages/EatingReflection';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/learning" replace />} />
            {/* Learning routes: static routes before dynamic :dimensionSlug */}
            <Route path="learning" element={<LearningHome />} />
            <Route path="learning/scenario/:scenarioSlug" element={<ScenarioDetail />} />
            <Route path="learning/ink/:scenarioSlug" element={<InkJourney />} />
            {/* Phase 1 restructure: legacy embrace-your-nature routes redirect
                to the four split challenges. */}
            <Route path="learning/journey/embrace-your-nature" element={<Navigate to="/learning/journey/self-acceptance/exploration/1" replace />} />
            <Route path="learning/journey/embrace-your-nature/exploration/1" element={<Navigate to="/learning/journey/self-acceptance/exploration/1" replace />} />
            <Route path="learning/journey/embrace-your-nature/exploration/2" element={<Navigate to="/learning/journey/perfectionism/exploration/1" replace />} />
            <Route path="learning/journey/embrace-your-nature/exploration/3" element={<Navigate to="/learning/journey/identity/exploration/1" replace />} />
            <Route path="learning/journey/embrace-your-nature/exploration/4" element={<Navigate to="/learning/journey/personal-transformation/exploration/1" replace />} />
            <Route path="learning/journey/:journeyId/reflection" element={<JourneyReflection />} />
            <Route path="learning/journey/:journeyId/exploration/:order" element={<ExplorationFlow />} />
            <Route path="learning/journey/:journeyId" element={<JourneyView />} />
            <Route path="learning/archive" element={<LearningArchive />} />
            <Route path="learning/:dimensionSlug" element={<DimensionScenarios />} />
            <Route path="meditate" element={<MeditationHome />} />
            <Route path="meditate/dimension/:slug" element={<MeditationDimension />} />
            <Route path="meditate/subtask/:id" element={<MeditationSubtask />} />
            <Route path="meditate/combinations" element={<MeditationCombinations />} />
            <Route path="meditate/combination/:id" element={<MeditationCombination />} />
            <Route path="meditate/group-practice" element={<MeditationGroupPractice />} />
            <Route path="meditate/harvest/:tier" element={<HarvestView />} />
            <Route path="meditate/harvest/:tier/reflection" element={<MeditationReflection />} />
            <Route path="sleep" element={<SleepHome />} />
            <Route path="sleep/orientation" element={<SleepOrientation />} />
            <Route path="sleep/basic" element={<SleepBasic />} />
            <Route path="sleep/advanced" element={<SleepAdvanced />} />
            <Route path="sleep/advance" element={<Navigate to="/sleep/advanced" replace />} />
            <Route path="sleep/harvest/:tier/reflection" element={<SleepReflection />} />
            <Route path="tao-weight" element={<EatingHome />} />
            <Route path="tao-weight/dinner" element={<DinnerSolution />} />
            <Route path="tao-weight/breakfast-dinner" element={<BreakfastDinnerSolution />} />
            <Route path="tao-weight/advanced" element={<AdvancedSolution />} />
            <Route path="tao-weight/challenge" element={<ChallengeHub />} />
            <Route path="tao-weight/challenge/table" element={<ChallengeSolution />} />
            <Route path="tao-weight/harvest/:tier/reflection" element={<EatingReflection />} />
            <Route path="harmony-resonance" element={<HarmonyResonance />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
