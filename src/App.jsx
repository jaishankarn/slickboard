import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import PropertiesPanel from './components/PropertiesPanel';
import CountdownWidget from './components/CountdownWidget';
import ReactionHandler from './components/ReactionHandler';
import ShareButton from './components/ShareButton';
import ConnectionStatus from './components/ConnectionStatus';
import useYjs from './store/useYjs';

function App() {
  useYjs(); // Initialize Yjs connection

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas />
      <Toolbar />
      <PropertiesPanel />
      <ShareButton />
      <CountdownWidget />
      <ReactionHandler />
      <ConnectionStatus />
    </div>
  );
}

export default App;
