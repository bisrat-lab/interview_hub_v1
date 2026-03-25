"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Filter,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  Clock,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

export interface ChallengeFilters {
  search: string;
  difficulty: string[];
  category: string[];
  status: string[];
  companies: string[];
  tags: string[];
}

interface ChallengeFiltersProps {
  filters: ChallengeFilters;
  onFiltersChange: (filters: ChallengeFilters) => void;
  availableCategories: string[];
  availableCompanies: string[];
  availableTags: string[];
  totalChallenges: number;
  filteredCount: number;
}

const ChallengeFiltersComponent = ({
  filters,
  onFiltersChange,
  availableCategories,
  availableCompanies,
  availableTags,
  totalChallenges,
  filteredCount,
}: ChallengeFiltersProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    difficulty: true,
    category: false,
    status: false,
    companies: false,
    tags: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section],
    });
  };

  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, search: value });
  };

  const handleDifficultyToggle = (difficulty: string) => {
    const newDifficulties = filters.difficulty.includes(difficulty)
      ? filters.difficulty.filter((d) => d !== difficulty)
      : [...filters.difficulty, difficulty];
    onFiltersChange({ ...filters, difficulty: newDifficulties });
  };

  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.category.includes(category)
      ? filters.category.filter((c) => c !== category)
      : [...filters.category, category];
    onFiltersChange({ ...filters, category: newCategories });
  };

  const handleStatusToggle = (status: string) => {
    const newStatuses = filters.status.includes(status)
      ? filters.status.filter((s) => s !== status)
      : [...filters.status, status];
    onFiltersChange({ ...filters, status: newStatuses });
  };

  const handleCompanyToggle = (company: string) => {
    const newCompanies = filters.companies.includes(company)
      ? filters.companies.filter((c) => c !== company)
      : [...filters.companies, company];
    onFiltersChange({ ...filters, companies: newCompanies });
  };

  const handleTagToggle = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onFiltersChange({ ...filters, tags: newTags });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      search: "",
      difficulty: [],
      category: [],
      status: [],
      companies: [],
      tags: [],
    });
  };

  const activeFilterCount =
    filters.difficulty.length +
    filters.category.length +
    filters.status.length +
    filters.companies.length +
    filters.tags.length +
    (filters.search ? 1 : 0);

  const difficulties = ["Easy", "Medium", "Hard"];
  const statuses = [
    { value: "solved", label: "Solved", icon: CheckCircle2, color: "text-green-600" },
    { value: "attempted", label: "Attempted", icon: Clock, color: "text-yellow-600" },
    { value: "not_started", label: "Not Started", icon: Circle, color: "text-gray-600" },
  ];

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Search challenges..."
          value={filters.search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10 pr-10 h-12 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 focus:border-primary"
        />
        {filters.search && (
          <button
            onClick={() => handleSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter Summary Bar */}
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 text-sm">
          <Filter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          <span className="font-medium text-gray-900 dark:text-white">
            {filteredCount} of {totalChallenges} challenges
          </span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary text-white text-xs font-semibold">
              {activeFilterCount} filter{activeFilterCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs h-8"
            >
              <X className="w-3 h-3 mr-1" />
              Clear All
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-8"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-1" />
                Hide
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-1" />
                Filters
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <Card className="border-2 border-border/50">
          <CardContent className="p-4 space-y-4">
            {/* Difficulty */}
            <FilterSection
              title="Difficulty"
              isExpanded={expandedSections.difficulty}
              onToggle={() => toggleSection("difficulty")}
              count={filters.difficulty.length}
            >
              <div className="grid grid-cols-3 gap-2">
                {difficulties.map((difficulty) => {
                  const isSelected = filters.difficulty.includes(difficulty);
                  const colorClass = {
                    Easy: "border-green-500 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/30",
                    Medium: "border-yellow-500 text-yellow-700 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950/30",
                    Hard: "border-red-500 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/30",
                  }[difficulty];

                  return (
                    <button
                      key={difficulty}
                      onClick={() => handleDifficultyToggle(difficulty)}
                      className={`px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                        isSelected
                          ? colorClass
                          : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      {difficulty}
                    </button>
                  );
                })}
              </div>
            </FilterSection>

            {/* Status */}
            <FilterSection
              title="Status"
              isExpanded={expandedSections.status}
              onToggle={() => toggleSection("status")}
              count={filters.status.length}
            >
              <div className="space-y-2">
                {statuses.map((status) => {
                  const Icon = status.icon;
                  return (
                    <label
                      key={status.value}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <Checkbox
                        checked={filters.status.includes(status.value)}
                        onCheckedChange={() => handleStatusToggle(status.value)}
                      />
                      <Icon className={`w-4 h-4 ${status.color}`} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {status.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </FilterSection>

            {/* Categories */}
            {availableCategories.length > 0 && (
              <FilterSection
                title="Categories"
                isExpanded={expandedSections.category}
                onToggle={() => toggleSection("category")}
                count={filters.category.length}
              >
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {availableCategories.map((category) => (
                    <label
                      key={category}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <Checkbox
                        checked={filters.category.includes(category)}
                        onCheckedChange={() => handleCategoryToggle(category)}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </FilterSection>
            )}

            {/* Companies */}
            {availableCompanies.length > 0 && (
              <FilterSection
                title="Companies"
                isExpanded={expandedSections.companies}
                onToggle={() => toggleSection("companies")}
                count={filters.companies.length}
              >
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {availableCompanies.map((company) => (
                    <label
                      key={company}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <Checkbox
                        checked={filters.companies.includes(company)}
                        onCheckedChange={() => handleCompanyToggle(company)}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {company}
                      </span>
                    </label>
                  ))}
                </div>
              </FilterSection>
            )}

            {/* Tags */}
            {availableTags.length > 0 && (
              <FilterSection
                title="Topics & Tags"
                isExpanded={expandedSections.tags}
                onToggle={() => toggleSection("tags")}
                count={filters.tags.length}
              >
                <div className="flex flex-wrap gap-2">
                  {availableTags.map((tag) => {
                    const isSelected = filters.tags.includes(tag);
                    return (
                      <button
                        key={tag}
                        onClick={() => handleTagToggle(tag)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-primary text-white"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </FilterSection>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

// Filter Section Component
interface FilterSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  count?: number;
  children: React.ReactNode;
}

const FilterSection = ({
  title,
  isExpanded,
  onToggle,
  count = 0,
  children,
}: FilterSectionProps) => {
  return (
    <div className="space-y-2">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h4>
          {count > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary text-white text-xs font-semibold">
              {count}
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        )}
      </button>
      {isExpanded && <div className="pl-2">{children}</div>}
    </div>
  );
};

export default ChallengeFiltersComponent;
