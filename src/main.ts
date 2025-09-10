/* eslint-disable prettier/prettier */
import { setEngine } from "./app/getEngine";
// import { LoadScreen } from "./app/screens/LoadScreen";
// import { GameScreen } from "./app/screens/GameScreen/GameScreen";
// import { MainScreen } from "./app/screens/main/MainScreen";  
import { userSettings } from "./app/utils/userSettings";
import { CreationEngine } from "./engine/engine";

import { extensions } from "pixi.js";
import { CreationResizePlugin } from "./engine/resize/ResizePlugin";

/**
 * Importing these modules will automatically register their plugins with the engine.
 */
import "@pixi/sound";
import { MenuScreen } from "./app/screens/GameScreen/MenuScreen";
// import "@esotericsoftware/spine-pixi-v8";

// ✅ Register resize plugin
extensions.add(CreationResizePlugin);

// Create a new creation engine instance
const engine = new CreationEngine();
setEngine(engine);

(async () => {
  // Initialize the creation engine instance with resize options
  await engine.init({
    background: "#380907ff",
    resizeTo: window, 
    resizeOptions: { 
      minWidth: 768, 
      minHeight: 1024, 
      letterbox: false 
    },
  });

  // Initialize the user settings
  userSettings.init();



  // await engine.navigation.showScreen(LoadScreen);
  // Show the main screen once the load screen is dismissed
  // await engine.navigation.showScreen(MainScreen);
  await engine.navigation.showScreen(MenuScreen);
})();

 