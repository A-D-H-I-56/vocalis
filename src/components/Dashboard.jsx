import { useState, useEffect } from "react";
import { Plus, Play, Trash2, Cpu, Headphones, Wand2, Info } from "lucide-react";
import { toast } from "react-toastify";
import Navbar from "./Navbar";
import api from "../api";

export default function Dashboard() {
  const [clones, setClones] = useState([]);
  const [loading, setLoading] = useState(true);

  // Clone Form
  const [cloneName, setCloneName] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [isCloning, setIsCloning] = useState(false);

  // Speak Form
  const [selectedClone, setSelectedClone] = useState("");
  const [textToSay, setTextToSay] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioResult, setAudioResult] = useState(null);

  const fetchClones = async () => {
    try {
      setLoading(true);
      const res = await api.get("/clones");
      setClones(res.data);
      if (res.data.length > 0 && !selectedClone) {
        setSelectedClone(res.data[0].clone_id);
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        // Handled by API interceptor or Navbar logout logic.
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClones();
  }, []);

  const handleCreateClone = async (e) => {
    e.preventDefault();
    if (!audioFile || !cloneName) return;
    setIsCloning(true);
    try {
      const formData = new FormData();
      formData.append("name", cloneName);
      formData.append("audio_file", audioFile);

      await api.post("/clone", formData);
      setCloneName("");
      setAudioFile(null);
      await fetchClones();
      toast.success("Voice cloned successfully!");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Error creating clone");
    } finally {
      setIsCloning(false);
    }
  };

  const handleDeleteClone = async (id) => {
    if (!window.confirm("Are you sure you want to delete this voice?")) return;
    try {
      await api.delete(`/clone/${id}`);
      await fetchClones();
      toast.info("Voice deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Delete error");
    }
  };

  const handleSpeak = async (e) => {
    e.preventDefault();
    if (!selectedClone || !textToSay) return;

    setIsSpeaking(true);
    setAudioResult(null);
    try {
      const res = await api.post(
        "/speak",
        {
          clone_id: selectedClone,
          text: textToSay,
          language: "en",
        },
        {
          responseType: "blob", // Important for audio files!
        },
      );

      const audioUrl = URL.createObjectURL(res.data);
      setAudioResult(audioUrl);
      toast.success("Audio generated successfully!");
    } catch (err) {
      toast.error("Error generating speech. Maybe embedding is missing?");
    } finally {
      setIsSpeaking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8 w-full">
        {/* Page Header */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
            Vocalis
          </h1>
          <p className="mt-2 max-w-2xl text-base text-gray-500 dark:text-gray-400">
            Create ultra-realistic voice clones or generate life-like speech
            from your saved voices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Create New Voice */}
          <section className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] dark:shadow-[0_2px_15px_-3px_rgba(220,38,38,0.07)] border border-gray-100 dark:border-zinc-800 transition-colors duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 mb-6">
                <Plus className="h-6 w-6 text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-950/50 p-1 rounded-md" />
                Clone a New Voice
              </h2>

              <form onSubmit={handleCreateClone} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    Speaker Name
                  </label>
                  <input
                    required
                    type="text"
                    value={cloneName}
                    onChange={(e) => setCloneName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 focus:bg-white dark:focus:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                    placeholder="e.g. Podcast Host"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 flex justify-between">
                    <span>
                      Audio Sample{" "}
                      <span className="text-gray-400 dark:text-zinc-500 font-medium">
                        (.wav/.mp3)
                      </span>
                    </span>
                  </label>
                  <input
                    required
                    type="file"
                    accept="audio/wav, audio/mpeg"
                    onChange={(e) => setAudioFile(e.target.files[0])}
                    className="w-full px-3 py-2 border border-gray-200 dark:border-zinc-700 rounded-xl bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-red-50 dark:file:bg-red-950 file:text-red-700 dark:file:text-red-400 hover:file:bg-red-100 dark:hover:file:bg-red-900/80 transition-all text-sm cursor-pointer"
                  />
                  <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" /> Best results with clear
                    6-10s audio without background noise.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={isCloning}
                  className="w-full bg-red-600 text-white rounded-xl py-3 px-4 shadow-[0_4px_14px_0_rgb(220,38,38,39%)] hover:bg-red-700 hover:shadow-[0_6px_20px_rgba(220,38,38,23%)] disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-2 font-medium transition-all"
                >
                  {isCloning ? (
                    <>
                      <Cpu className="h-5 w-5 animate-spin" />
                      <span>Processing Clone...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-5 w-5" />
                      <span>Start Voice Cloning</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] dark:shadow-[0_2px_15px_-3px_rgba(220,38,38,0.07)] border border-gray-100 dark:border-zinc-800 transition-colors duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6 border-b border-gray-100 dark:border-zinc-800 pb-4">
                Your Voice Vault
              </h2>
              {loading ? (
                <div className="flex justify-center p-6">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 dark:border-red-500"></div>
                </div>
              ) : clones.length === 0 ? (
                <div className="text-center py-8 px-4 bg-gray-50 dark:bg-zinc-800/50 rounded-xl border border-dashed border-gray-300 dark:border-zinc-700">
                  <Headphones className="mx-auto h-10 w-10 text-gray-400 dark:text-zinc-500 mb-3" />
                  <p className="text-gray-600 dark:text-gray-300 font-medium">
                    No voices cloned yet.
                  </p>
                  <p className="text-sm text-gray-400 dark:text-zinc-500 mt-1">
                    Upload an audio sample to get started.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                  {clones.map((clone) => (
                    <li
                      key={clone.clone_id}
                      className="group flex items-center justify-between p-3.5 bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700/50 rounded-xl border border-gray-200 dark:border-zinc-700 hover:border-red-200 dark:hover:border-red-900/50 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-red-50 dark:bg-red-950/50 flex items-center justify-center text-red-600 dark:text-red-500">
                          <Wand2 className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-zinc-200">
                          {clone.original_filename}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeleteClone(clone.clone_id)}
                        className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete voice"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* Right Column: Generate Speech */}
          <section className="lg:col-span-7">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] dark:shadow-[0_2px_15px_-3px_rgba(220,38,38,0.07)] border border-gray-100 dark:border-zinc-800 transition-colors duration-300">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 mb-2">
                <Play className="h-6 w-6 text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-zinc-800 p-1 rounded-md fill-current" />
                Text-to-Speech Studio
              </h2>
              <p className="text-sm text-gray-500 dark:text-zinc-400 mb-8 border-b border-gray-100 dark:border-zinc-800 pb-6">
                Type anything, and listen to it in your custom cloned voice.
              </p>

              <form onSubmit={handleSpeak} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    Select Voice Profile
                  </label>
                  <select
                    value={selectedClone}
                    onChange={(e) => setSelectedClone(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-zinc-100 focus:bg-white dark:focus:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-gray-400 focus:border-transparent transition-all cursor-pointer appearance-none"
                    required
                  >
                    <option value="" disabled>
                      -- Choose a voice --
                    </option>
                    {clones.map((clone) => (
                      <option key={clone.clone_id} value={clone.clone_id}>
                        {clone.original_filename}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 flex justify-between items-center">
                    <span>Text Content</span>
                    <span className="text-xs font-normal text-gray-400 dark:text-zinc-500">
                      {textToSay.length} chars
                    </span>
                  </label>
                  <textarea
                    required
                    value={textToSay}
                    onChange={(e) => setTextToSay(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 focus:bg-white dark:focus:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-gray-400 focus:border-transparent min-h-[180px] resize-y transition-all leading-relaxed"
                    placeholder="E.g. Hey everyone, welcome back to another episode! Today we are discussing AI and how it's shaping the future of audio..."
                  ></textarea>
                </div>

                <div className="pt-2 border-t border-gray-100 dark:border-zinc-800">
                  <button
                    type="submit"
                    disabled={
                      isSpeaking || clones.length === 0 || !textToSay.trim()
                    }
                    className="w-full bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl py-3.5 px-4 shadow-[0_4px_14px_0_rgb(0,0,0,39%)] dark:shadow-[0_4px_14px_0_rgb(255,255,255,15%)] hover:bg-gray-800 dark:hover:bg-white hover:shadow-[0_6px_20px_rgba(0,0,0,23%)] dark:hover:shadow-[0_6px_20px_rgba(255,255,255,25%)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 font-medium transition-all"
                  >
                    {isSpeaking ? (
                      <>
                        <Cpu className="h-5 w-5 animate-pulse" />
                        <span>Rendering Audio...</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-5 w-5 fill-current" />
                        <span>Generate High Quality Audio</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {audioResult && (
                <div className="mt-8 p-6 bg-red-50 dark:bg-zinc-800/80 rounded-xl border border-red-100 dark:border-red-900/30 overflow-hidden transform transition-all animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-red-900 dark:text-red-400 font-bold flex items-center gap-2">
                      <Headphones className="h-4 w-4" /> Ready to listen
                    </p>
                    <a
                      href={audioResult}
                      download="generated-speech.wav"
                      className="text-xs font-semibold text-red-600 dark:text-red-500 hover:text-red-800 dark:hover:text-red-300 underline underline-offset-2 transition-colors"
                    >
                      Download Audio
                    </a>
                  </div>
                  <audio
                    controls
                    src={audioResult}
                    className="w-full h-11 focus:outline-none"
                    autoPlay
                  ></audio>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
