import { useState } from "react";
import MobileNavigation from '../MobileNavigation';

export default function MobileNavigationExample() {
  const [currentPath, setCurrentPath] = useState("/");

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 p-6 pb-20">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-semibold">Current Page: {currentPath}</h2>
          <p className="text-muted-foreground">
            Try tapping the navigation buttons below to see them in action
          </p>
        </div>
      </div>
      
      <MobileNavigation 
        currentPath={currentPath}
        onNavigate={setCurrentPath}
      />
    </div>
  );
}