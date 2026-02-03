import React from 'react';
import { Wizard, Task, Spell } from '../types';
import WizardStats from './WizardStats';
import TasksList from './TasksList';
import SpellsList from './SpellsList';

interface GameScreenProps {
  wizard: Wizard;
  tasks: Task[];
  spells: Spell[];
  onCompleteTask: (task: Task) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ wizard, tasks, spells, onCompleteTask }) => {
  return (
    <>
      <header>
        <h1>🧙‍♂️ Wizard Training Academy</h1>
      </header>

      <div className="screen main-game">
        <div className="game-header">
          <WizardStats wizard={wizard} />
        </div>

        <div className="game-content">
          <TasksList tasks={tasks} onCompleteTask={onCompleteTask} />
          <SpellsList spells={spells} unlockedSpells={wizard.spells} />
        </div>
      </div>
    </>
  );
};

export default GameScreen;