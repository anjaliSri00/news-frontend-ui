// components/events/EventFilters.tsx
export function EventFilters() {
  return (
    <section className="w-full px-gutter py-space-md border-b border-border-subtle">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-space-md">
        <div>
          <h3 className="font-headline-md text-primary">Global Design Calendar</h3>
          <p className="font-body-sm text-on-surface-variant">
            Filter forthcoming symposia, exhibitions, and product launches.
          </p>
        </div>
        <div className="flex flex-wrap gap-space-sm w-full md:w-auto">
          <select className="bg-surface-container-lowest border border-border-subtle px-space-sm py-space-xs font-body-sm text-on-surface focus:outline-none focus:border-primary">
            <option>All Months</option>
            <option>May 2027</option>
            <option>June 2027</option>
            <option>July 2027</option>
            <option>September 2027</option>
          </select>
          <select className="bg-surface-container-lowest border border-border-subtle px-space-sm py-space-xs font-body-sm text-on-surface focus:outline-none focus:border-primary">
            <option>All Cities</option>
            <option>London</option>
            <option>Basel</option>
            <option>Tokyo</option>
            <option>New York</option>
          </select>
          <select className="bg-surface-container-lowest border border-border-subtle px-space-sm py-space-xs font-body-sm text-on-surface focus:outline-none focus:border-primary">
            <option>All Types</option>
            <option>Symposium</option>
            <option>Exhibition</option>
            <option>Fair</option>
            <option>Lecture</option>
          </select>
        </div>
      </div>
    </section>
  );
}