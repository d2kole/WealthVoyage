import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-6 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <p className="text-foreground">Click the button to toggle between light and dark themes</p>
        <ThemeToggle />
      </div>
    </div>
  );
}