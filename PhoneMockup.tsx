import { useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  Coins,
  Footprints,
  Gift,
  PlayCircle,
  RotateCw,
  Target,
  User,
} from 'lucide-react';

type PreviewTab = 'dashboard' | 'rewards' | 'profile';

export function PhoneMockup() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('dashboard');
  const [dailyBonusClaimed, setDailyBonusClaimed] = useState(false);

  const steps = 6420;
  const dailyGoal = 8000;
  const progressPercent = Math.round((steps / dailyGoal) * 100);
  const virtualCoins = dailyBonusClaimed ? 265 : 240;

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-[320px] rounded-[2.5rem] border-[6px] border-[#0A2E1D] bg-[#0A2E1D] p-2 shadow-xl">
        <div className="overflow-hidden rounded-[2rem] bg-[#F7FAF8]">
          {/* Android Status Bar */}
          <div className="flex items-center justify-between bg-[#0A2E1D] px-5 py-2.5 text-[11px] font-medium text-[#D1FAE5]">
            <span>WALK EARN</span>
            <span className="tabular-nums">Android UI</span>
          </div>

          {/* Interactive Screen Switcher */}
          <div className="border-b border-[#E2ECE6] bg-white px-4 py-2.5">
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#EFF5F1] p-1">
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'dashboard'
                    ? 'bg-white text-[#0A2E1D] shadow-xs'
                    : 'text-[#475E52] hover:text-[#0A2E1D]'
                }`}
              >
                Activity
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('rewards')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'rewards'
                    ? 'bg-white text-[#0A2E1D] shadow-xs'
                    : 'text-[#475E52] hover:text-[#0A2E1D]'
                }`}
              >
                Rewards
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'profile'
                    ? 'bg-white text-[#0A2E1D] shadow-xs'
                    : 'text-[#475E52] hover:text-[#0A2E1D]'
                }`}
              >
                Profile
              </button>
            </div>
          </div>

          {/* Phone Screen Content */}
          <div className="min-h-[410px] p-4">
            {activeTab === 'dashboard' && (
              <div className="space-y-3.5">
                <div className="rounded-2xl bg-[#0A2E1D] p-4 text-white">
                  <div className="flex items-center justify-between text-xs text-[#A7F3D0]">
                    <span>Today&apos;s Steps</span>
                    <span className="tabular-nums">{progressPercent}% of goal</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <div>
                      <p className="font-display text-3xl font-extrabold tabular-nums">
                        {steps.toLocaleString()}
                      </p>
                      <p className="mt-0.5 text-xs text-[#D1FAE5] tabular-nums">
                        Goal: {dailyGoal.toLocaleString()} steps
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16A34A]/25 text-[#4ADE80]">
                      <Footprints className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[#E2ECE6] bg-white p-3">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#475E52]">
                      <Coins className="h-3.5 w-3.5 text-[#16A34A]" />
                      <span>Virtual Coins</span>
                    </div>
                    <p className="mt-1.5 font-display text-xl font-bold text-[#0A2E1D] tabular-nums">
                      {virtualCoins}
                    </p>
                    <p className="text-[11px] text-[#5B7466]">In-app units</p>
                  </div>

                  <div className="rounded-xl border border-[#E2ECE6] bg-white p-3">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#475E52]">
                      <Activity className="h-3.5 w-3.5 text-[#16A34A]" />
                      <span>Distance</span>
                    </div>
                    <p className="mt-1.5 font-display text-xl font-bold text-[#0A2E1D] tabular-nums">
                      4.8 km
                    </p>
                    <p className="text-[11px] text-[#5B7466]">Sample walk</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#15803D]">
                        <Gift className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#0A2E1D]">Daily Bonus</p>
                        <p className="text-[11px] text-[#5B7466]">+25 virtual coins</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDailyBonusClaimed((prev) => !prev)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        dailyBonusClaimed
                          ? 'bg-[#EFF5F1] text-[#15803D]'
                          : 'bg-[#16A34A] text-white hover:bg-[#15803D]'
                      }`}
                    >
                      {dailyBonusClaimed ? 'Collected' : 'Collect'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'rewards' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <p className="text-xs font-medium text-[#475E52]">Virtual Coin Balance</p>
                  <div className="mt-1 flex items-center justify-between">
                    <p className="font-display text-2xl font-extrabold text-[#0A2E1D] tabular-nums">
                      {virtualCoins} Coins
                    </p>
                    <Coins className="h-5 w-5 text-[#16A34A]" />
                  </div>
                  <p className="mt-1 text-[11px] text-[#5B7466]">
                    Virtual coins are in-app rewards only.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#15803D]">
                      <RotateCw className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0A2E1D]">Spin & Lucky Rewards</p>
                      <p className="text-[11px] text-[#5B7466]">
                        Optional daily wheel for virtual coins
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#15803D]">
                      <PlayCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0A2E1D]">Rewarded Ads</p>
                      <p className="text-[11px] text-[#5B7466]">
                        Subject to ad availability & partner rules
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#15803D]">
                      <Target className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0A2E1D]">Goal Milestones</p>
                      <p className="text-[11px] text-[#5B7466]">
                        Reach daily walking goals to earn coins
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A2E1D] text-white">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#0A2E1D]">Walker Profile</p>
                    <p className="text-xs text-[#5B7466]">Daily target · 8,000 steps</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <p className="text-xs font-semibold text-[#0A2E1D]">Activity Permissions</p>
                  <div className="mt-2 flex items-center justify-between text-xs text-[#475E52]">
                    <span>Physical Activity Sensor</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Enabled
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2ECE6] bg-white p-3.5">
                  <p className="text-xs font-semibold text-[#0A2E1D]">Weekly Summary</p>
                  <div className="mt-2.5 grid grid-cols-7 gap-1.5 pt-1">
                    {[45, 70, 60, 88, 75, 92, 80].map((height, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-1">
                        <div className="flex h-16 w-full items-end rounded bg-[#EFF5F1] p-0.5">
                          <div
                            className="w-full rounded-xs bg-[#16A34A]"
                            style={{ height: `${height}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-[#5B7466]">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#E2ECE6] bg-white p-3 text-xs text-[#475E52]">
                  <Award className="h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>Consistent activity tracking & virtual milestones</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 max-w-[300px] text-center text-xs text-[#5B7466]">
        Illustrative interface preview. Sample values shown do not represent cash earnings.
      </p>
    </div>
  );
}
