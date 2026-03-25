"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Lock, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { markHintUsed } from "@/lib/action/challengeProgress";

interface HintsPanelProps {
  hints: string[];
  challengeId: string;
  hintsUsed: number[];
  isAuthenticated: boolean;
  onHintRevealed?: (hintIndex: number) => void;
}

const HintsPanel = ({
  hints,
  challengeId,
  hintsUsed: initialHintsUsed = [],
  isAuthenticated,
  onHintRevealed,
}: HintsPanelProps) => {
  const [revealedHints, setRevealedHints] = useState<number[]>(initialHintsUsed);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isRevealing, setIsRevealing] = useState<number | null>(null);

  // Update revealed hints when initialHintsUsed changes
  useEffect(() => {
    setRevealedHints(initialHintsUsed);
  }, [initialHintsUsed]);

  const revealNextHint = async () => {
    const nextHintIndex = revealedHints.length;

    if (nextHintIndex >= hints.length) return;

    setIsRevealing(nextHintIndex);

    // Update local state immediately for better UX
    setRevealedHints([...revealedHints, nextHintIndex]);

    // Save to database if authenticated
    if (isAuthenticated) {
      await markHintUsed(challengeId, nextHintIndex);
    }

    // Callback
    onHintRevealed?.(nextHintIndex);

    setIsRevealing(null);
  };

  const revealSpecificHint = async (index: number) => {
    if (revealedHints.includes(index)) return;

    setIsRevealing(index);

    // Reveal all hints up to and including this one
    const newRevealedHints = Array.from(new Set([...revealedHints, ...Array.from({ length: index + 1 }, (_, i) => i)]));
    setRevealedHints(newRevealedHints.sort((a, b) => a - b));

    // Save to database if authenticated
    if (isAuthenticated) {
      for (let i = 0; i <= index; i++) {
        if (!revealedHints.includes(i)) {
          await markHintUsed(challengeId, i);
        }
      }
    }

    // Callback
    onHintRevealed?.(index);

    setIsRevealing(null);
  };

  const allHintsRevealed = revealedHints.length === hints.length;
  const hasHints = hints && hints.length > 0;

  if (!hasHints) {
    return null;
  }

  return (
    <Card className="bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-950/20 dark:to-orange-950/20 border-2 border-yellow-200/50 dark:border-yellow-800/30 shadow-sm">
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-yellow-500 dark:bg-yellow-600 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Hints</h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {revealedHints.length} of {hints.length} revealed
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-700 dark:text-gray-300"
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="space-y-2 pt-2">
            {/* Hint List */}
            {hints.map((hint, index) => {
              const isRevealed = revealedHints.includes(index);
              const isCurrentlyRevealing = isRevealing === index;

              return (
                <div
                  key={index}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                    isRevealed
                      ? "bg-white dark:bg-gray-800 border-yellow-300 dark:border-yellow-700 shadow-sm"
                      : "bg-gray-100 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Hint Number/Icon */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
                        isRevealed
                          ? "bg-yellow-500 dark:bg-yellow-600 text-white"
                          : "bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {isRevealed ? <Eye className="w-3 h-3" /> : index + 1}
                    </div>

                    {/* Hint Content */}
                    <div className="flex-1">
                      {isRevealed ? (
                        <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                          {hint}
                        </p>
                      ) : (
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-2">
                            <Lock className="w-3 h-3" />
                            Hint {index + 1} (Click to reveal)
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => revealSpecificHint(index)}
                            disabled={isCurrentlyRevealing}
                            className="text-xs h-7"
                          >
                            {isCurrentlyRevealing ? "Revealing..." : "Reveal"}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Reveal Next Button */}
            {!allHintsRevealed && (
              <Button
                onClick={revealNextHint}
                disabled={isRevealing !== null}
                className="w-full bg-yellow-500 hover:bg-yellow-600 dark:bg-yellow-600 dark:hover:bg-yellow-700 text-white font-medium"
              >
                {isRevealing !== null ? (
                  "Revealing..."
                ) : (
                  <>
                    <Lightbulb className="w-4 h-4 mr-2" />
                    Reveal Next Hint ({revealedHints.length + 1}/{hints.length})
                  </>
                )}
              </Button>
            )}

            {/* All Hints Revealed Message */}
            {allHintsRevealed && (
              <div className="text-center py-2">
                <p className="text-sm font-medium text-yellow-700 dark:text-yellow-400">
                  ✨ All hints revealed! You've got this!
                </p>
              </div>
            )}

            {/* Warning for non-authenticated users */}
            {!isAuthenticated && revealedHints.length > 0 && (
              <div className="mt-3 p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  💡 Sign in to save your hint progress across sessions
                </p>
              </div>
            )}
          </div>
        )}

        {/* Collapsed Preview */}
        {!isExpanded && revealedHints.length > 0 && (
          <div className="text-xs text-gray-600 dark:text-gray-400">
            You've revealed {revealedHints.length} hint{revealedHints.length !== 1 ? "s" : ""}. Click to view.
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default HintsPanel;
