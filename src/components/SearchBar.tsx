interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

/** A labelled search box. Fully controlled by its parent. */
export function SearchBar({ value, onChange, label = 'Search movies' }: SearchBarProps) {
  return (
    <div className="field">
      <label htmlFor="search">{label}</label>
      <input
        id="search"
        type="search"
        value={value}
        placeholder="Title, director or genre"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
