import React, { useState } from 'react';
import { MapPin, Layers, Plus } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { AVAILABLE_CITIES } from '../../data/cities';
import { useAppStore } from '../../store/useAppStore';
import { useProjectStore } from '../../store/useProjectStore';
import { formatNumber } from '../../utils/formatters';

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
    'Auto & 2W Bays',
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
      title="Create Urban Planning Project"
      subtitle="Configure an Indian city road network workspace and baseline IRC-106 traffic scenario."
      maxWidthClass="max-w-xl"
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
            Launch Intervention Designer
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
              Project Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Madhapur Bus Priority & Signal Sync"
              className="w-full h-9 px-3 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] placeholder-[#5F7184] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
              Lead Authority / Agency
            </label>
            <input
              type="text"
              value={authority}
              onChange={(e) => setAuthority(e.target.value)}
              placeholder={selectedCity.authorityLabel}
              className="w-full h-9 px-3 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] placeholder-[#5F7184] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
            Target Indian City Network
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {AVAILABLE_CITIES.map((city) => {
              const active = city.cityId === cityId;
              return (
                <button
                  key={city.cityId}
                  type="button"
                  onClick={() => setCityId(city.cityId)}
                  className={`p-2.5 rounded-[5px] border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#38BDF8]/10 border-[#38BDF8] text-[#E7EDF4]'
                      : 'bg-[#0B1016] border-[#253341] text-[#91A0AF] hover:border-[#34475B]'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#38BDF8]' : 'text-[#5F7184]'}`}
                    />
                    <span className="text-xs font-medium text-[#E7EDF4] truncate">
                      {city.cityName}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#91A0AF] mt-1 truncate">{city.state}</div>
                  <div className="text-[10px] font-mono text-[#667788] mt-1">
                    ~{formatNumber(city.totalRoadsMapped)} segs
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-2 px-2.5 py-1.5 rounded-[5px] bg-[#0B1016] border border-[#253341]/70 flex items-center justify-between text-[11px] text-[#91A0AF]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <Layers className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              {selectedCity.authorityLabel}
            </span>
            <span className="text-[11px] text-[#22C55E] shrink-0">{selectedCity.availability}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
              Initial Scenario Name
            </label>
            <input
              type="text"
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              className="w-full h-9 px-3 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
              Baseline Calibration
            </label>
            <div className="h-9 px-3 bg-[#0B1016] border border-[#253341] rounded-[5px] flex items-center justify-between text-xs text-[#91A0AF]">
              <span>Weekday Peak (IST)</span>
              <span className="font-mono text-[10px] text-[#38BDF8]">06:00–22:00</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
            Planning Objective / DPR Scope
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the corridor problem statement and proposed intervention..."
            className="w-full p-2.5 bg-[#0B1016] border border-[#253341] rounded-[5px] text-xs text-[#E7EDF4] placeholder-[#5F7184] focus:outline-none focus:border-[#38BDF8] resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#E7EDF4] mb-1.5">
            Intervention Focus
          </label>
          <div className="flex flex-wrap gap-1.5">
            {presetTags.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-2.5 py-1 rounded-[5px] text-[11px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#38BDF8]/14 border-[#38BDF8]/50 text-[#38BDF8]'
                      : 'bg-[#0B1016] border-[#253341] text-[#91A0AF] hover:text-[#E7EDF4]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </form>
    </Modal>
  );
};
