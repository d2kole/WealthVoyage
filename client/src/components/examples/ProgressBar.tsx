import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="space-y-6 p-6 max-w-md">
      <div>
        <h3 className="font-medium mb-2">75% Complete</h3>
        <ProgressBar value={750} max={1000} />
      </div>
      <div>
        <h3 className="font-medium mb-2">25% Complete</h3>
        <ProgressBar value={250} max={1000} />
      </div>
      <div>
        <h3 className="font-medium mb-2">100% Complete</h3>
        <ProgressBar value={1000} max={1000} />
      </div>
    </div>
  );
}