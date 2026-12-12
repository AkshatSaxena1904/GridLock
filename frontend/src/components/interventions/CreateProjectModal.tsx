import React, { useState } from 'react';
import { MapPin, Plus } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { AVAILABLE_CITIES } from '../../data/cities';
import { useAppStore } from '../../store/useAppStore';
import { useProjectStore } from '../../store/useProjectStore';

export const CreateProjectModal: React.FC = () => {
  const open = useAppStore((s) => s.createModalOpen);
  const setOpen = useAppStore((s) => s.setCreateModalOpen);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const createProject = useProjectStore((s) => s.createProject);

  const [name, setName] = useState('');
  const [cityId, setCityId] = useState('hyderabad-hitec');
  const [authority, setAuthority] = useState('');
  const [scenarioName, setScenarioName] = useState('Scenario A: Proposed Intervention');
  const [description, setDescription] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'Bus Priority',
    'Junction Redesign',
  ]);

  const presetTags = [
    'Bus Priority',
    'Footpath Upgrade',
    'Pedestrian Zone',
    'Signal Retiming',
    'Junction Redesign',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const selectedCity =
    AVAILABLE_CITIES.find((c) => c.cityId === cityId) ?? AVAILABLE_CITIES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createProject({
      name,
      cityId,
      authority: authority || selectedCity.authorityLabel,
      description,
      scenarioName,
      tags: selectedTags,
    });
    setName('');
    setAuthority('');
    setDescription('');
    setOpen(false);
    setActivePage('interventions');
  };

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Create Planning Project"
      subtitle="Select a city network and baseline scenario."
      maxWidthClass="max-w-lg"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleSubmit}
            disabled={!name.trim()}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Create Project
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-card">
          <div>
            <label className="block text-xs font-medium text-text-primary mb-1.5">
              Project Name <span className="text-flow-congested">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Madhapur Bus Priority"
              className="w-full h-9 px-3 bg-bg-main border border-border-subtle rounded-control text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-primary mb-1.5">
              Authority
            </label>
            <input
              type="text"
              value={authority}
              onChange={(e) => setAuthority(e.target.value)}
              placeholder={selectedCity.authorityLabel}
              className="w-full h-9 px-3 bg-bg-main border border-border-subtle rounded-control text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-primary mb-1.5">
            City Network
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gap">
            {AVAILABLE_CITIES.map((city) => {
              const active = city.cityId === cityId;
              return (
                <button
                  key={city.cityId}
                  type="button"
                  onClick={() => setCityId(city.cityId)}
                  className={`p-2.5 rounded-control border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-accent/12 border-accent text-text-primary'
                      : 'bg-bg-main border-border-subtle text-text-secondary hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-accent' : 'text-text-muted'}`}
                    />
                    <span className="text-xs font-medium text-text-primary truncate">
                      {city.cityName}
                    </span>
                  </div>
                  <div className="text-[11px] text-text-secondary mt-1 truncate">{city.state}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-primary mb-1.5">
            Scenario Name
          </label>
          <input
            type="text"
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            className="w-full h-9 px-3 bg-bg-main border border-border-subtle rounded-control text-xs text-text-primary focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-primary mb-1.5">
            Scope
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the corridor objective..."
            className="w-full p-2.5 bg-bg-main border border-border-subtle rounded-control text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent resize-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {presetTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-2.5 py-1 rounded-control text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-accent/14 border-border-strong text-accent'
                    : 'bg-bg-main border-border-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </form>
    </Modal>
  );
};
