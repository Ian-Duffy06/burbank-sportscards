import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ChevronDown, Check, Bookmark } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

interface FiltersScreenProps {
  type?: string;
}

export default function FiltersScreen({ type: propsType }: FiltersScreenProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const type = propsType || searchParams.get('type') || 'singles';
  
  const gradingRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const attributesRef = useRef<HTMLDivElement>(null);

  // Filter States
  const [category, setCategory] = useState<string | null>(null);
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [selectedTCG, setSelectedTCG] = useState<string[]>([]);
  const [selectedEntertainment, setSelectedEntertainment] = useState<string[]>([]);
  const [expandedSection, setExpandedSection] = useState<'category' | 'grading' | 'price' | 'year' | 'attributes' | null>(null);

  const [gradingStatus, setGradingStatus] = useState<string | null>(null);
  const [selectedBoxTypes, setSelectedBoxTypes] = useState<string[]>([]);
  
  const companies = ['PSA', 'BGS', 'SGC', 'CGC', 'TAG', 'CSG', 'HGA', 'Other'];
  
  const sportsBoxTypes = [
    'Blaster Box', 'Breakers Delight', 'Cello Box', 'Choice Box', 'Complete set', 
    'Fast Break Box', 'FOTL Box', 'Hanger Box', 'Hobby Blaster Box', 'Hobby Box', 
    'Hobby Mega Box', 'Hybrid/H2 Box', 'International Box', 'Jumbo Box', 'Mega Box', 
    'No Huddle Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 
    'Sticker Box', 'T-Mall box', 'Tin', 'Wax Box'
  ];

  const tcgBoxTypes = [
    'Booster Box', 'Booster Bundle', 'Booster Case', 'Bundle Box', 'Collection Box', 
    'Collector Booster Box', 'Collector Box', 'Deck', 'Draft Box', 'Elite Trainer Box', 
    'Hanger', 'Mini Tin', 'Packs', 'Tin', 'Delight Box'
  ];

  const entertainmentBoxTypes = [
    'Blaster box', 'Booster Box', 'Delight Box', 'Hobby Box', 
    'Mega Box', 'Sapphire Box', 'Special Edition'
  ];

  const defaultBoxTypes = Array.from(new Set([...sportsBoxTypes, ...tcgBoxTypes, ...entertainmentBoxTypes])).sort();

  const tcgBoxTypeMap: Record<string, string[]> = {
    'Pokemon': ['Booster Box', 'Booster Bundle', 'Collection Box', 'Deck', 'Elite Trainer Box', 'Hanger', 'Mini Tin', 'Packs', 'Tin'],
    'One Piece': ['Booster Box', 'Booster Case', 'Collection Box', 'Packs'],
    'Yu-Gi-Oh!': ['Booster Box', 'Deck', 'Packs', 'Tin'],
    'Magic The Gathering': ['Booster Box', 'Bundle Box', 'Collector Booster Box', 'Collector Box', 'Deck', 'Draft Box', 'Packs'],
    'Lorcana': ['Booster Box', 'Booster Bundle', 'Deck', 'Packs']
  };

  const entertainmentBoxTypeMap: Record<string, string[]> = {
    'Disney': ['Blaster box', 'Hobby Box', 'Mega Box', 'Sapphire Edition'],
    'Marvel': ['Blaster Box', 'Box', 'Delight Box', 'Hobby Box', 'Sapphire Edition'],
    'Star Wars': ['Hobby Box', 'Box', 'Sapphire Edition', 'Special Edition'],
    'Non-Sport': ['Booster box', 'Hobby Box', 'Box']
  };

  const sportsBoxTypeMap: Record<string, string[]> = {
    'Baseball': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'Complete set', 'FOTL Box', 'Hanger Box', 'Hobby Blaster Box', 'Hobby Box', 'Hobby Mega Box', 'Hybrid/H2 Box', 'International Box', 'Jumbo Box', 'Mega Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'T-Mall box', 'Tin', 'Wax Box'],
    'Basketball': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'Choice Box', 'Complete set', 'Fast Break Box', 'FOTL Box', 'Hanger Box', 'Hobby Box', 'Hobby Mega Box', 'Hybrid/H2 Box', 'International Box', 'Jumbo Box', 'Mega Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'T-Mall box', 'Tin', 'Wax Box'],
    'Football': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'Choice Box', 'Complete set', 'Fast Break Box', 'FOTL Box', 'Hanger Box', 'Hobby Blaster Box', 'Hobby Box', 'Hobby Mega Box', 'Hybrid/H2 Box', 'International Box', 'Jumbo Box', 'Mega Box', 'No Huddle Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'T-Mall box', 'Tin', 'Wax Box'],
    'Hockey': ['Blaster Box', 'Cello Box', 'Complete set', 'Hanger Box', 'Hobby Box', 'International Box', 'Mega Box', 'Packs', 'Retail Box', 'Special Edition', 'Sticker Box', 'Tin', 'Wax Box'],
    'Racing': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'FOTL Box', 'Hanger Box', 'Hobby Box', 'International Box', 'Mega Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'Wax Box'],
    'Multi-Sport': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'Hanger Box', 'Hobby Box', 'Mega Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'Wax Box'],
    'Golf': ['Blaster Box', 'Cello Box', 'Complete set', 'FOTL Box', 'Hobby Box', 'International Box', 'Mega Box', 'Packs', 'Retail Box', 'Special Edition', 'Tin', 'Wax Box'],
    'WNBA': ['Blaster Box', 'Cello Box', 'FOTL Box', 'Hanger Box', 'Hobby Box', 'Hobby Blaster Box', 'Mega Box', 'Packs', 'Retail Box', 'Special Edition', 'Wax Box'],
    'Soccer': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'Choice Box', 'FOTL Box', 'Hanger Box', 'Hobby Box', 'Hobby Blaster Box', 'Hybrid/H2 Box', 'International Box', 'Jumbo Box', 'Mega Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'T-Mall box', 'Tin', 'Wax Box'],
    'Combat': ['Blaster Box', 'Breakers Delight', 'Cello Box', 'Choice Box', 'FOTL Box', 'Hanger Box', 'Hobby Box', 'Hybrid/H2 Box', 'International Box', 'Jumbo Box', 'Mega Box', 'Packs', 'Retail Box', 'Sapphire Box', 'Special Edition', 'Sticker Box', 'T-Mall box', 'Tin', 'Wax Box']
  };

  const currentBoxTypes = (() => {
    if (category === 'Sports') {
      if (selectedSports.length === 0) return sportsBoxTypes;
      const relevant = selectedSports
        .filter(cat => sportsBoxTypeMap[cat])
        .flatMap(cat => sportsBoxTypeMap[cat]);
      
      if (relevant.length === 0) return sportsBoxTypes;
      return Array.from(new Set(relevant)).sort();
    }
    if (category === 'TCG') {
      if (selectedTCG.length === 0) return tcgBoxTypes;
      const relevant = selectedTCG
        .filter(cat => tcgBoxTypeMap[cat])
        .flatMap(cat => tcgBoxTypeMap[cat]);
      
      if (relevant.length === 0) return tcgBoxTypes;
      return Array.from(new Set(relevant)).sort();
    }
    if (category === 'Entertainment') {
      if (selectedEntertainment.length === 0) return entertainmentBoxTypes;
      const relevant = selectedEntertainment
        .filter(cat => entertainmentBoxTypeMap[cat])
        .flatMap(cat => entertainmentBoxTypeMap[cat]);
      
      if (relevant.length === 0) return entertainmentBoxTypes;
      return Array.from(new Set(relevant)).sort();
    }
    return defaultBoxTypes;
  })();

  const attributes = ['Autograph', 'Memorabilia', 'Rookie Card', 'Serial Numbered', 'Refractor'];
  const sportsManufacturers = ['Fleer', 'Leaf', 'Panini', 'Parkside', 'Playoff', 'Pulse', 'Racing', 'Sage', 'Score', 'Skybox', 'Tristar', 'Topps', 'Upper Deck'].sort();
  const tcgManufacturers = ['Wizards of the Coast'];
  const entertainmentManufacturers = ['Card Fun', 'Fleer', 'Kakawow', 'Leaf', 'MetaZoo', 'Panini', 'Rittenhouse', 'Sports Cardiverse', 'Topps', 'Topps Chrome', 'Upper Deck'].sort();
  const defaultManufacturers = Array.from(new Set([...sportsManufacturers, ...tcgManufacturers, ...entertainmentManufacturers])).sort();

  const entertainmentManufacturerMap: Record<string, string[]> = {
    'Disney': ['Topps', 'Topps Chrome', 'Panini', 'Upper Deck', 'Fleer', 'Kakawow'],
    'Star Wars': ['Topps', 'Topps Chrome', 'Fleer', 'Kakawow'],
    'Marvel': ['Topps', 'Topps Chrome', 'Panini', 'Upper Deck', 'Fleer', 'Kakawow'],
    'Non-Sport': ['Topps', 'Topps Chrome', 'Panini', 'Upper Deck', 'Rittenhouse', 'Fleer', 'Kakawow']
  };

  const sportsManufacturerMap: Record<string, string[]> = {
    'Baseball': ['Fleer', 'Leaf', 'Panini', 'Parkside', 'Playoff', 'Pulse', 'Sage', 'Score', 'Skybox', 'Tristar'],
    'Basketball': ['Fleer', 'Leaf', 'Panini', 'Parkside', 'Playoff', 'Pulse', 'Sage', 'Score', 'Skybox', 'Tristar'],
    'Football': ['Fleer', 'Leaf', 'Panini', 'Parkside', 'Playoff', 'Pulse', 'Sage', 'Score', 'Skybox', 'Tristar'],
    'Soccer': ['Leaf', 'Panini', 'Parkside', 'Sage', 'Score'],
    'Hockey': ['Fleer', 'Leaf', 'Panini', 'Playoff', 'Pulse', 'Sage', 'Score', 'Skybox', 'Tristar'],
    'WNBA': ['Fleer', 'Leaf', 'Panini', 'Sage', 'Score', 'Skybox'],
    'Combat': ['Fleer', 'Leaf', 'Panini', 'Playoff', 'Score', 'Skybox', 'Tristar'],
    'Racing': ['Fleer', 'Leaf', 'Panini', 'Parkside', 'Score', 'Racing', 'Skybox'],
    'Golf': ['Fleer', 'Leaf', 'Panini', 'Skybox'],
    'Multi-Sport': ['Fleer', 'Leaf', 'Panini', 'Parkside', 'Playoff', 'Pulse', 'Sage', 'Score', 'Skybox', 'Tristar']
  };

  const currentManufacturers = (() => {
    if (category === 'Sports') {
      if (selectedSports.length === 0) return sportsManufacturers;
      const relevant = selectedSports
        .filter(cat => sportsManufacturerMap[cat])
        .flatMap(cat => sportsManufacturerMap[cat]);
      
      if (relevant.length === 0) return sportsManufacturers;
      return Array.from(new Set(relevant)).sort();
    }
    if (category === 'TCG') return tcgManufacturers;
    if (category === 'Entertainment') {
      if (selectedEntertainment.length === 0) return entertainmentManufacturers;
      const relevant = selectedEntertainment
        .filter(cat => entertainmentManufacturerMap[cat])
        .flatMap(cat => entertainmentManufacturerMap[cat]);
      
      if (relevant.length === 0) return entertainmentManufacturers;
      return Array.from(new Set(relevant)).sort();
    }
    return defaultManufacturers;
  })();

  const sportsCategories = ['Baseball', 'Basketball', 'Football', 'Soccer', 'Hockey', 'WNBA', 'Combat', 'Racing', 'Golf', 'Multi-Sport'];
  const tcgCategories = ['Pokemon', 'One Piece', 'Yu-Gi-Oh!', 'Magic The Gathering', 'Lorcana'];
  const entertainmentCategories = ['Disney', 'Star Wars', 'Marvel', 'Non-Sport'];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i);

  const suppliesCategories = ['Sleeves', 'Top Loaders', 'Storage', 'Protection'];

  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [minGrade, setMinGrade] = useState(1);
  const [maxGrade, setMaxGrade] = useState(10);
  const [minGradeInput, setMinGradeInput] = useState('');
  const [maxGradeInput, setMaxGradeInput] = useState('');
  const [isMinTop, setIsMinTop] = useState(true);

  // Sync inputs only if they are not empty (to allow empty default)
  useEffect(() => {
    if (minGrade.toString() !== minGradeInput && minGradeInput !== '') {
      setMinGradeInput(minGrade.toString());
    }
  }, [minGrade]);

  useEffect(() => {
    if (maxGrade.toString() !== maxGradeInput && maxGradeInput !== '') {
      setMaxGradeInput(maxGrade.toString());
    }
  }, [maxGrade]);
  
  const [priceRange, setPriceRange] = useState<string | null>(null);
  const [showCustomPrice, setShowCustomPrice] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [showYearPickerModal, setShowYearPickerModal] = useState(false);
  const [showCustomYear, setShowCustomYear] = useState(false);
  const [minYear, setMinYear] = useState('');
  const [maxYear, setMaxYear] = useState('');
  
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>([]);
  const [selectedManufacturers, setSelectedManufacturers] = useState<string[]>([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [savedFilters, setSavedFilters] = useState<{name: string, state: any}[]>([]);
  const [selectedSavedFilter, setSelectedSavedFilter] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Load saved filters from localStorage on mount
  useEffect(() => {
    const key = `saved_filters_${type}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        setSavedFilters(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse saved filters", e);
      }
    }
  }, [type]);

  // Persist saved filters to localStorage when they change
  useEffect(() => {
    if (savedFilters.length > 0) {
      localStorage.setItem(`saved_filters_${type}`, JSON.stringify(savedFilters));
    }
  }, [savedFilters, type]);

  // Load current filters from localStorage on mount
  useEffect(() => {
    const key = `active_filters_${type}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const state = JSON.parse(stored);
        setCategory(state.category);
        setSelectedSports(state.selectedSports || []);
        setSelectedTCG(state.selectedTCG || []);
        setSelectedEntertainment(state.selectedEntertainment || []);
        setGradingStatus(state.gradingStatus);
        setSelectedBoxTypes(state.selectedBoxTypes || []);
        setSelectedCompanies(state.selectedCompanies || []);
        setMinGrade(state.minGrade ?? 1);
        setMaxGrade(state.maxGrade ?? 10);
        setPriceRange(state.priceRange);
        setMinPrice(state.minPrice || '');
        setMaxPrice(state.maxPrice || '');
        setSelectedYear(state.selectedYear);
        setMinYear(state.minYear || '');
        setMaxYear(state.maxYear || '');
        setSelectedAttributes(state.selectedAttributes || []);
        setSelectedManufacturers(state.selectedManufacturers || []);
      } catch (e) {
        console.error("Failed to parse active filters", e);
      }
    }
  }, [type]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const refs = [
        { ref: gradingRef, id: 'grading' },
        { ref: categoryRef, id: 'category' },
        { ref: priceRef, id: 'price' },
        { ref: yearRef, id: 'year' },
        { ref: attributesRef, id: 'attributes' }
      ];

      const clickedInside = refs.some(({ ref }) => ref.current && ref.current.contains(event.target as Node));
      
      if (!clickedInside) {
        setExpandedSection(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleAttribute = (attr: string) => {
    setSelectedAttributes(prev =>
      prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]
    );
  };

  const toggleCompany = (comp: string) => {
    setSelectedCompanies(prev => 
      prev.includes(comp) ? prev.filter(c => c !== comp) : [...prev, comp]
    );
  };

  const handleClearAll = () => {
    setCategory(null);
    setSelectedSports([]);
    setSelectedTCG([]);
    setSelectedEntertainment([]);
    setGradingStatus(null);
    setSelectedBoxTypes([]);
    setExpandedSection(null);
    setSelectedCompanies([]);
    setMinGrade(1);
    setMaxGrade(10);
    setPriceRange(null);
    setShowCustomPrice(false);
    setMinPrice('');
    setMaxPrice('');
    setSelectedYear(null);
    setShowCustomYear(false);
    setMinYear('');
    maxYear && setMaxYear('');
    setSelectedAttributes([]);
    setSelectedManufacturers([]);
    setSelectedSavedFilter(null);
    localStorage.removeItem(`active_filters_${type}`);
  };

  const applySavedFilter = (filter: {name: string, state: any}) => {
    if (selectedSavedFilter === filter.name) {
      handleClearAll();
      return;
    }
    
    const { state } = filter;
    setCategory(state.category);
    setSelectedSports(state.selectedSports);
    setSelectedTCG(state.selectedTCG);
    setSelectedEntertainment(state.selectedEntertainment);
    setGradingStatus(state.gradingStatus);
    setSelectedBoxTypes(state.selectedBoxTypes || []);
    setSelectedCompanies(state.selectedCompanies);
    setMinGrade(state.minGrade);
    setMaxGrade(state.maxGrade);
    setPriceRange(state.priceRange);
    setMinPrice(state.minPrice);
    setMaxPrice(state.maxPrice);
    setSelectedYear(state.selectedYear);
    setMinYear(state.minYear);
    setMaxYear(state.maxYear);
    setSelectedAttributes(state.selectedAttributes || []);
    setSelectedManufacturers(state.selectedManufacturers || []);
    setSelectedSavedFilter(filter.name);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 mb-32 flex flex-col gap-3 animate-in slide-in-from-bottom-6 duration-500">
      <header className="fixed top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 h-16 shadow-2xl">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-full transition-all text-white active:scale-90">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-lexend font-black uppercase tracking-[0.2em] text-xl text-white text-center flex-1">
          {type === 'new-sealed' ? 'New Sealed' : type === 'home' ? 'Global' : type.charAt(0).toUpperCase() + type.slice(1)} Filters
        </h1>
        <div className="w-10" />
      </header>

      <div className="mt-20 space-y-3">
        {/* Category */}
        <section 
          ref={categoryRef}
          className="space-y-3 py-3 px-5 bg-surface-low rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group cursor-pointer"
          onClick={() => setExpandedSection(prev => prev === 'category' ? null : 'category')}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black uppercase tracking-[0.25em] text-white">Category</h2>
            <div
              className={`p-2 rounded-xl bg-white/5 text-neutral-400 transition-transform ${expandedSection === 'category' ? 'rotate-180' : ''}`}
            >
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="flex w-full bg-black/50 p-1 rounded-2xl ring-1 ring-white/5 gap-1" onClick={(e) => e.stopPropagation()}>
            {(type === 'supplies' ? ['Sleeves', 'Top Loaders'] : ['Sports', 'TCG', 'Entertainment']).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (category === cat) {
                    setCategory(null);
                    setSelectedSports([]);
                    setSelectedTCG([]);
                    setSelectedEntertainment([]);
                    setSelectedBoxTypes([]);
                    setSelectedManufacturers([]);
                    setExpandedSection(null);
                  } else {
                    setCategory(cat as any);
                    // Reset selections for other categories
                    if (cat !== 'Sports') setSelectedSports([]);
                    if (cat !== 'TCG') setSelectedTCG([]);
                    if (cat !== 'Entertainment') setSelectedEntertainment([]);
                    setSelectedBoxTypes([]);
                    setSelectedManufacturers([]);
                    setExpandedSection('category');
                  }
                }}
                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${
                  category === cat
                    ? 'bg-brand-red text-white shadow-xl'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {expandedSection === 'category' && category && type !== 'supplies' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="pt-2 pb-2">
                  <div className="grid grid-cols-2 gap-2">
                    {(category === 'Sports' 
                      ? sportsCategories 
                      : category === 'TCG' 
                        ? tcgCategories 
                        : entertainmentCategories
                    ).map((subCat) => {
                      const isSelected = category === 'Sports' 
                        ? selectedSports.includes(subCat)
                        : category === 'TCG'
                          ? selectedTCG.includes(subCat)
                          : selectedEntertainment.includes(subCat);
                      
                      return (
                        <button
                          key={subCat}
                          onClick={() => {
                            if (category === 'Sports') {
                              setSelectedSports(selectedSports.includes(subCat) 
                                ? selectedSports.filter(s => s !== subCat) 
                                : [...selectedSports, subCat]);
                            } else if (category === 'TCG') {
                              setSelectedTCG(selectedTCG.includes(subCat) 
                                ? selectedTCG.filter(s => s !== subCat) 
                                : [...selectedTCG, subCat]);
                            } else {
                              setSelectedEntertainment(selectedEntertainment.includes(subCat) 
                                ? selectedEntertainment.filter(s => s !== subCat) 
                                : [...selectedEntertainment, subCat]);
                            }
                          }}
                          className={`flex items-center justify-center py-2.5 px-3 rounded-xl border transition-all text-center ${
                            isSelected
                              ? 'bg-brand-red/20 border-brand-red text-white shadow-md'
                              : 'bg-surface-high border-white/5 text-neutral-400 hover:border-white/10'
                          }`}
                        >
                          <span className={`text-[10px] font-black uppercase tracking-tight leading-tight line-clamp-1 ${isSelected ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-400'}`}>
                            {subCat}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Reordered Manufacturer Section for Sealed */}
        {(type === 'sealed' || type === 'new-sealed') && (
          <section 
            ref={attributesRef}
            className="space-y-1.5 py-3 px-5 bg-surface-low rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group cursor-pointer"
            onClick={() => setExpandedSection(prev => prev === 'attributes' ? null : 'attributes')}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black uppercase tracking-[0.25em] text-white">
                Manufacturer
              </h2>
              <div
                className={`p-2 rounded-xl bg-white/5 text-neutral-400 transition-transform ${expandedSection === 'attributes' ? 'rotate-180' : ''}`}
              >
                <ChevronDown size={14} />
              </div>
            </div>

            <AnimatePresence>
              {expandedSection === 'attributes' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="pt-3 space-y-4 font-lexend">
                    <div className="grid grid-cols-2 gap-2">
                      {currentManufacturers.map((man) => {
                        const isSelected = selectedManufacturers.includes(man);
                        return (
                          <button
                            key={man}
                            onClick={() => {
                              setSelectedManufacturers(prev => 
                                prev.includes(man) ? prev.filter(m => m !== man) : [...prev, man]
                              );
                            }}
                            className={`flex items-center justify-center py-3 px-4 rounded-xl border font-bold text-[10px] uppercase tracking-widest transition-all ${
                              isSelected
                                ? 'bg-brand-red/20 border-brand-red text-white shadow-lg'
                                : 'bg-surface-high border-white/5 text-neutral-400 hover:text-white'
                            }`}
                          >
                            {man}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        )}

        {/* Grading/Box Type Section */}
        {type !== 'supplies' && (
          <section 
            ref={gradingRef}
            className="space-y-1.5 py-3 px-5 bg-surface-low rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group cursor-pointer"
            onClick={() => setExpandedSection(prev => prev === 'grading' ? null : 'grading')}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black uppercase tracking-[0.25em] text-white">
                {(type === 'sealed' || type === 'new-sealed') ? 'Box Type' : 'Grading'}
              </h2>
              <div
                className={`p-2 rounded-xl bg-white/5 text-neutral-400 transition-transform ${expandedSection === 'grading' ? 'rotate-180' : ''}`}
              >
                <ChevronDown size={14} />
              </div>
            </div>

            {!(type === 'sealed' || type === 'new-sealed') && (
              <div className="flex w-full bg-black/50 p-1 rounded-xl ring-1 ring-white/5 gap-1" onClick={(e) => e.stopPropagation()}>
                {['Raw', 'Graded'].map((status) => (
                  <button
                    key={status}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (gradingStatus === status) {
                        setGradingStatus(null);
                        setExpandedSection(null);
                        setMinGrade(1);
                        setMaxGrade(10);
                        setSelectedCompanies([]);
                      } else {
                        setGradingStatus(status);
                        if (status === 'Graded') setExpandedSection('grading');
                        else setExpandedSection(null);
                      }
                    }}
                    className={`flex-1 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg ${
                      gradingStatus === status
                        ? 'bg-brand-red text-white shadow-lg'
                        : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}

            <AnimatePresence>
              {expandedSection === 'grading' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="space-y-4 pt-2">
                    {(type === 'sealed' || type === 'new-sealed') ? (
                      <div className="grid grid-cols-2 gap-2">
                        {currentBoxTypes.map((box) => {
                          const isSelected = selectedBoxTypes.includes(box);
                          return (
                            <button
                              key={box}
                              onClick={() => {
                                setSelectedBoxTypes(prev => 
                                  prev.includes(box) ? prev.filter(b => b !== box) : [...prev, box]
                                );
                              }}
                              className={`flex items-center justify-center py-3 px-4 rounded-xl border font-bold text-[10px] uppercase tracking-widest transition-all ${
                                isSelected
                                  ? 'bg-brand-red/20 border-brand-red text-white shadow-lg'
                                  : 'bg-surface-high border-white/5 text-neutral-400 hover:text-white'
                              }`}
                            >
                              {box}
                            </button>
                          );
                        })}
                      </div>
                    ) : gradingStatus === 'Graded' && (
                      <>
                        {/* Company Selection (Checkboxes) */}
                        <div className="space-y-2">
                          <label className="text-[9px] font-black uppercase tracking-widest text-neutral-600 block ml-1">Companies</label>
                          <div className="flex flex-wrap gap-2">
                            {companies.map((comp) => (
                              <button
                                key={comp}
                                onClick={() => toggleCompany(comp)}
                                className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all flex items-center justify-center ${
                                  selectedCompanies.includes(comp)
                                    ? 'bg-brand-red/20 border-brand-red text-white'
                                    : 'bg-surface-high border-white/5 text-neutral-400 hover:text-neutral-200'
                                }`}
                              >
                                {comp}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase tracking-widest text-neutral-600 block ml-1">Min-Max Grade</label>
                            <div className="flex bg-surface-high rounded-xl overflow-hidden border border-white/10 divide-x-2 divide-white/20 h-[46px] shadow-lg">
                              <div className="flex flex-1 items-center px-4">
                                <input
                                  type="number"
                                  step="0.5"
                                  min="1"
                                  max="10"
                                  placeholder="Min 1"
                                  value={minGradeInput}
                                  onChange={(e) => setMinGradeInput(e.target.value)}
                                  onBlur={(e) => {
                                    const valStr = e.target.value;
                                    if (!valStr) {
                                      setMinGrade(1);
                                      setMinGradeInput('');
                                      return;
                                    }
                                    let val = Math.round(Number(valStr) * 2) / 2;
                                    val = Math.max(1, Math.min(val, 10));
                                    // Ensure right side cannot be lower than left
                                    if (val > maxGrade) {
                                      setMinGrade(maxGrade);
                                      setMinGradeInput(maxGrade.toString());
                                    } else {
                                      setMinGrade(val);
                                      setMinGradeInput(val.toString());
                                    }
                                  }}
                                  className="w-full bg-transparent border-none p-0 font-black text-base text-white placeholder:text-neutral-600 focus:ring-0 text-left"
                                />
                              </div>
                              <div className="flex flex-1 items-center px-4">
                                <input
                                  type="number"
                                  step="0.5"
                                  min="1"
                                  max="10"
                                  placeholder="Max 10"
                                  value={maxGradeInput}
                                  onChange={(e) => setMaxGradeInput(e.target.value)}
                                  onBlur={(e) => {
                                    const valStr = e.target.value;
                                    if (!valStr) {
                                      setMaxGrade(10);
                                      setMaxGradeInput('');
                                      return;
                                    }
                                    let val = Math.round(Number(valStr) * 2) / 2;
                                    val = Math.max(1, Math.min(val, 10));
                                    // Ensure right side cannot be lower than left
                                    if (val < minGrade) {
                                      setMaxGrade(minGrade);
                                      setMaxGradeInput(minGrade.toString());
                                    } else {
                                      setMaxGrade(val);
                                      setMaxGradeInput(val.toString());
                                    }
                                  }}
                                  className="w-full bg-transparent border-none p-0 font-black text-base text-white placeholder:text-neutral-600 focus:ring-0 text-left"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Dual Range Slider */}
                        <div 
                          className="pt-1 px-8"
                          onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const percent = Math.max(0, Math.min(x / rect.width, 1));
                            const rawClicked = 1 + (percent * 9);
                            const clickedGrade = Math.round(rawClicked * 2) / 2;
                            
                            const distToMin = Math.abs(clickedGrade - minGrade);
                            const distToMax = Math.abs(clickedGrade - maxGrade);
                            
                            const halfway = (minGrade + maxGrade) / 2;
                            if (clickedGrade > halfway) {
                              setIsMinTop(false);
                            } else {
                              setIsMinTop(true);
                            }
                          }}
                          onPointerDown={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const percent = Math.max(0, Math.min(x / rect.width, 1));
                            const rawClicked = 1 + (percent * 9);
                            const clickedGrade = Math.round(rawClicked * 2) / 2;
                            
                            const halfway = (minGrade + maxGrade) / 2;
                            if (clickedGrade < halfway) {
                              const val = Math.min(clickedGrade, maxGrade);
                              setMinGrade(Math.max(1, val));
                            } else {
                              const val = Math.max(clickedGrade, minGrade);
                              setMaxGrade(Math.min(val, 10));
                            }
                          }}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[9px] font-black uppercase tracking-widest text-neutral-500">Grade Range</span>
                            <div className="flex items-center gap-1">
                              <span className="text-brand-red font-black italic tracking-tighter text-sm uppercase">MT {minGrade} - {maxGrade}</span>
                            </div>
                          </div>
                          
                          <div className="relative h-8 flex items-center">
                            <div className="absolute w-full h-1 bg-black rounded-full shadow-inner ring-1 ring-white/5" />
                            
                            <motion.div 
                              className="absolute h-1 bg-brand-red rounded-full"
                              style={{
                                left: `${((minGrade - 1) / 9) * 100}%`,
                                right: `${100 - ((maxGrade - 1) / 9) * 100}%`
                              }}
                            />
                            
                            <input
                              type="range"
                              min="1"
                              max="10"
                              step="0.5"
                              value={minGrade}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                if (val <= maxGrade) setMinGrade(val);
                              }}
                              className={`absolute w-full h-full opacity-0 cursor-pointer ${isMinTop ? 'z-30' : 'z-20'}`}
                            />
                            <input
                              type="range"
                              min="1"
                              max="10"
                              step="0.5"
                              value={maxGrade}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                if (val >= minGrade) setMaxGrade(val);
                              }}
                              className={`absolute w-full h-full opacity-0 cursor-pointer ${!isMinTop ? 'z-30' : 'z-20'}`}
                            />
                            
                            <div 
                              className="absolute w-4 h-4 bg-white rounded-full shadow-xl z-25 pointer-events-none ring-2 ring-brand-red/20 border-2 border-brand-red"
                              style={{ left: `calc(${((minGrade - 1) / 9) * 100}% - 8px)` }}
                            />
                            <div 
                              className="absolute w-4 h-4 bg-white rounded-full shadow-xl z-15 pointer-events-none ring-2 ring-brand-red/20 border-2 border-brand-red"
                              style={{ left: `calc(${((maxGrade - 1) / 9) * 100}% - 8px)` }}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        )}

        {/* Pricing */}
        <section 
          ref={priceRef}
          className="space-y-1.5 py-3 px-5 bg-surface-low rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group cursor-pointer"
          onClick={() => setExpandedSection(prev => prev === 'price' ? null : 'price')}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black uppercase tracking-[0.25em] text-white">Price</h2>
            <div
              className={`p-2 rounded-xl bg-white/5 text-neutral-400 transition-transform ${expandedSection === 'price' ? 'rotate-180' : ''}`}
            >
              <ChevronDown size={14} />
            </div>
          </div>

          <AnimatePresence>
            {expandedSection === 'price' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
                onClick={(e) => e.stopPropagation()} // Prevent closing when interacting with content
              >
                <div className="pt-4 space-y-4">
                  {!showCustomPrice ? (
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Under $25', value: '0-25' },
                        { label: '$25 - $100', value: '25-100' },
                        { label: '$100 - $500', value: '100-500' },
                        { label: '$500 - $1k', value: '500-1000' },
                        { label: '$1k - $5k', value: '1000-5000' },
                        { label: '$5k+', value: '5000+' }
                      ].map((preset) => (
                        <button
                          key={preset.value}
                          onClick={() => setPriceRange(priceRange === preset.value ? null : preset.value)}
                          className={`py-3 px-4 rounded-xl border font-bold text-[10px] uppercase tracking-widest transition-all ${
                            priceRange === preset.value
                              ? 'bg-brand-red/20 border-brand-red text-white shadow-lg'
                              : 'bg-surface-high border-white/5 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                      <button
                        onClick={() => {
                          setShowCustomPrice(true);
                          setPriceRange(null);
                        }}
                        className="col-span-2 py-3 px-4 rounded-xl font-extrabold text-[10px] uppercase tracking-widest bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all mt-1"
                      >
                        Custom Range
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="flex items-center justify-between">
                        <label className="text-[9px] font-black uppercase tracking-widest text-neutral-600 ml-1">Custom Prices</label>
                        <button 
                          onClick={() => {
                            setShowCustomPrice(false);
                            setMinPrice('');
                            setMaxPrice('');
                          }}
                          className="text-[9px] font-black uppercase tracking-widest text-white hover:underline"
                        >
                          Back to Presets
                        </button>
                      </div>
                      <div className="flex bg-surface-high rounded-xl overflow-hidden border border-white/10 divide-x-2 divide-white/20 h-[46px] shadow-lg">
                        <div className="flex flex-1 items-center px-4">
                          <span className="text-neutral-500 mr-2 font-bold text-xs">$</span>
                          <input
                            type="number"
                            inputMode="numeric"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            onBlur={(e) => {
                              const val = e.target.value;
                              if (val && maxPrice && Number(val) > Number(maxPrice)) {
                                setMinPrice(maxPrice);
                              }
                            }}
                            className="w-full bg-transparent border-none p-0 font-black text-base text-white focus:ring-0"
                          />
                        </div>
                        <div className="flex flex-1 items-center px-4">
                          <span className="text-neutral-500 mr-2 font-bold text-xs">$</span>
                          <input
                            type="number"
                            inputMode="numeric"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            onBlur={(e) => {
                              const val = e.target.value;
                              if (val && minPrice && Number(val) < Number(minPrice)) {
                                setMaxPrice(minPrice);
                              }
                            }}
                            className="w-full bg-transparent border-none p-0 font-black text-base text-white focus:ring-0"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Year Section */}
        {type !== 'supplies' && (
          <section 
            ref={yearRef}
            className="space-y-1.5 py-3 px-5 bg-surface-low rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group cursor-pointer"
            onClick={() => setExpandedSection(prev => prev === 'year' ? null : 'year')}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black uppercase tracking-[0.25em] text-white">Year</h2>
              <div
                className={`p-2 rounded-xl bg-white/5 text-neutral-400 transition-transform ${expandedSection === 'year' ? 'rotate-180' : ''}`}
              >
                <ChevronDown size={14} />
              </div>
            </div>

            <AnimatePresence>
              {expandedSection === 'year' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="pt-3 space-y-3">
                    {!showCustomYear ? (
                      <div className="space-y-2">
                        <button
                          onClick={() => setShowYearPickerModal(true)}
                          className="w-full flex items-center justify-between py-4 px-5 rounded-2xl bg-surface-high border border-white/5 group active:scale-[0.98] transition-all"
                        >
                          <span className="font-bold text-sm text-white">
                            {selectedYear ? selectedYear : 'Select Specific Year'}
                          </span>
                          <ChevronDown size={16} className="text-neutral-500 group-hover:text-white transition-colors" />
                        </button>

                        <button
                          onClick={() => {
                            setShowCustomYear(true);
                            setSelectedYear(null);
                          }}
                          className="w-full py-4 px-4 rounded-xl font-extrabold text-[10px] uppercase tracking-widest bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all"
                        >
                          Custom Range
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex items-center justify-between">
                          <label className="text-[9px] font-black uppercase tracking-widest text-neutral-600 ml-1">Custom Year Range</label>
                          <button 
                            onClick={() => {
                              setShowCustomYear(false);
                              setMinYear('');
                              setMaxYear('');
                            }}
                            className="text-[9px] font-black uppercase tracking-widest text-white hover:underline"
                          >
                            Back to Wheel
                          </button>
                        </div>
                        <div className="flex bg-surface-high rounded-xl overflow-hidden border border-white/10 divide-x-2 divide-white/20 h-[46px] shadow-lg">
                          <div className="flex flex-1 items-center px-4">
                            <input
                              type="number"
                              inputMode="numeric"
                              placeholder="Min (1900)"
                              value={minYear}
                              onChange={(e) => setMinYear(e.target.value)}
                              onBlur={(e) => {
                                const val = e.target.value;
                                if (val && parseInt(val) < 1900) setMinYear('1900');
                                else if (val && parseInt(val) > currentYear) setMinYear(currentYear.toString());
                                else if (val && maxYear && parseInt(val) > parseInt(maxYear)) setMinYear(maxYear);
                              }}
                              className="w-full bg-transparent border-none p-0 font-black text-base text-white focus:ring-0"
                            />
                          </div>
                          <div className="flex flex-1 items-center px-4">
                            <input
                              type="number"
                              inputMode="numeric"
                              placeholder={`Max (${currentYear})`}
                              value={maxYear}
                              onChange={(e) => setMaxYear(e.target.value)}
                              onBlur={(e) => {
                                const val = e.target.value;
                                if (val && parseInt(val) < 1900) setMaxYear('1900');
                                else if (val && parseInt(val) > currentYear) setMaxYear(currentYear.toString());
                                else if (val && minYear && parseInt(val) < parseInt(minYear)) setMaxYear(minYear);
                              }}
                              className="w-full bg-transparent border-none p-0 font-black text-base text-white focus:ring-0"
                            />
                          </div>
                        </div>
                        <p className="text-[8px] text-neutral-600 font-bold uppercase tracking-widest text-center">Auto-prompted to 1900 - {currentYear}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        )}

        {/* Attributes Section for Non-Sealed */}
        {!(type === 'sealed' || type === 'new-sealed') && type !== 'supplies' && (
          <section 
            ref={attributesRef}
            className="space-y-1.5 py-3 px-5 bg-surface-low rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group cursor-pointer"
            onClick={() => setExpandedSection(prev => prev === 'attributes' ? null : 'attributes')}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black uppercase tracking-[0.25em] text-white">
                Attributes
              </h2>
              <div
                className={`p-2 rounded-xl bg-white/5 text-neutral-400 transition-transform ${expandedSection === 'attributes' ? 'rotate-180' : ''}`}
              >
                <ChevronDown size={14} />
              </div>
            </div>

            <AnimatePresence>
              {expandedSection === 'attributes' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="pt-3 space-y-4 font-lexend">
                    <div className="grid grid-cols-2 gap-2">
                        {(category === 'TCG' 
                          ? ['On Sale', 'Numbered']
                          : category === 'Entertainment'
                            ? ['On Sale', 'Numbered', 'Autograph']
                            : ['On Sale', 'RPA', 'Rookie', 'Autograph', 'Memorabilia', 'Numbered']
                        ).map((attr) => {
                          const isSelected = selectedAttributes.includes(attr);
                          return (
                            <button
                              key={attr}
                              onClick={() => toggleAttribute(attr)}
                              className={`flex items-center justify-center py-3 px-4 border rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${
                                isSelected
                                  ? 'bg-brand-red/20 border-brand-red text-white shadow-lg truncate'
                                  : 'bg-surface-high border-white/5 text-neutral-400 hover:text-white truncate'
                              }`}
                            >
                              {attr}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        )}
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 w-full px-6 py-4 bg-black/90 backdrop-blur-xl border-t border-white/10 z-50 flex flex-col gap-3">
        {/* Saved Filters Area */}
        <div className="w-full flex justify-center border-b border-white/5 pb-2">
          {savedFilters.length > 0 ? (
            <div className="flex gap-2 overflow-x-auto no-scrollbar w-full justify-center">
              {savedFilters.map((filter) => (
                <button 
                  key={filter.name} 
                  onClick={() => applySavedFilter(filter)}
                  className={`px-4 py-1.5 border rounded-full text-[9px] font-black uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                    selectedSavedFilter === filter.name
                      ? 'bg-brand-red border-brand-red text-white shadow-[0_0_15px_rgba(220,20,60,0.4)]'
                      : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/20'
                  }`}
                >
                  {filter.name}
                </button>
              ))}
            </div>
          ) : (
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-600 py-1">Saved filters will appear here.</span>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleClearAll}
            className="flex-1 bg-surface-high hover:bg-surface-high/80 text-white font-black py-5 rounded-2xl uppercase tracking-[0.2em] shadow-xl active:scale-[0.98] transition-all border border-white/10 text-[10px]"
          >
            Reset
          </button>
          <button
            onClick={() => {
              const currentState = {
                category,
                selectedSports,
                selectedTCG,
                selectedEntertainment,
                gradingStatus,
                selectedBoxTypes,
                selectedCompanies,
                minGrade,
                maxGrade,
                priceRange,
                minPrice,
                maxPrice,
                selectedYear,
                minYear,
                maxYear,
                selectedAttributes,
                selectedManufacturers
              };
              localStorage.setItem(`active_filters_${type}`, JSON.stringify(currentState));
              navigate(-1);
            }}
            className="flex-[2] bg-brand-red hover:bg-brand-red-dark text-white font-black py-5 rounded-2xl uppercase tracking-[0.2em] shadow-2xl active:scale-[0.98] transition-all ring-2 ring-white/5 text-[10px]"
          >
            Apply
          </button>
          <button
            onClick={() => setShowSaveModal(true)}
            className="w-16 bg-surface-high hover:bg-surface-high/80 text-white font-black rounded-2xl shadow-xl active:scale-[0.98] transition-all border border-white/10 flex items-center justify-center"
          >
            <Bookmark size={20} />
          </button>
        </div>
      </div>

      {/* Save Filter Modal */}
      <AnimatePresence>
        {showSaveModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSaveModal(false)}
              className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-surface-low border border-white/10 rounded-[40px] p-8 shadow-2xl"
            >
              <h3 className="text-white font-black uppercase tracking-[0.25em] text-lg mb-3 text-center leading-tight">
                Save Filter<br />Selection
              </h3>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 ml-1">Filter Name</label>
                  <input
                    type="text"
                    placeholder="Enter filter name..."
                    value={filterName}
                    onChange={(e) => {
                      setFilterName(e.target.value);
                      setSaveError(null);
                    }}
                    className={`w-full bg-black/40 border rounded-2xl px-6 py-5 text-white font-bold text-base placeholder:text-neutral-700 outline-none transition-all shadow-inner ${
                      saveError ? 'border-brand-red ring-1 ring-brand-red/50' : 'border-neutral-700/50 focus:ring-2 focus:ring-brand-red/50 focus:border-brand-red/50'
                    }`}
                    autoFocus
                  />
                  {saveError && (
                    <p className="text-[9px] font-bold text-brand-red uppercase tracking-widest ml-1 animate-in fade-in slide-in-from-top-1">
                      {saveError}
                    </p>
                  )}
                </div>
                <div className="flex gap-4 pt-1">
                  <button
                    onClick={() => {
                      setShowSaveModal(false);
                      setSaveError(null);
                    }}
                    className="flex-1 py-5 text-[10px] font-black uppercase tracking-widest text-white transition-all bg-white/5 border border-neutral-700/50 rounded-2xl hover:bg-white/10 active:scale-95"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!filterName.trim()) return;
                      const name = filterName.trim();
                      if (savedFilters.some(f => f.name === name)) {
                        setSaveError("Name already used");
                        return;
                      }
                      
                      const currentState = {
                        category,
                        selectedSports,
                        selectedTCG,
                        selectedEntertainment,
                        gradingStatus,
                        selectedCompanies,
                        minGrade,
                        maxGrade,
                        priceRange,
                        minPrice,
                        maxPrice,
                        selectedYear,
                        minYear,
                        maxYear,
                        selectedAttributes,
                        selectedManufacturers
                      };

                      setSavedFilters(prev => [{ name, state: currentState }, ...prev]);
                      setShowSaveModal(false);
                      setFilterName('');
                      setSaveError(null);
                    }}
                    className="flex-1 py-5 bg-brand-red text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-brand-red/20 active:scale-95 transition-all"
                  >
                    Save
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Year Picker Modal */}
      <AnimatePresence>
        {showYearPickerModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowYearPickerModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-sm bg-surface-low border border-white/10 rounded-[32px] overflow-hidden flex flex-col max-h-[60vh] shadow-2xl shadow-black"
            >
              <header className="relative flex items-center justify-center px-6 py-5 border-b border-white/5 shrink-0">
                <button 
                  onClick={() => setShowYearPickerModal(false)}
                  className="absolute left-6 p-1.5 hover:bg-white/5 rounded-full transition-all text-neutral-400 hover:text-white"
                >
                  <ArrowLeft size={16} />
                </button>
                <h3 className="font-lexend font-black uppercase tracking-[0.2em] text-xs text-white text-center">Select Year</h3>
              </header>

              <div className="flex-1 overflow-y-auto py-2 px-4 no-scrollbar">
                <div className="grid grid-cols-1 gap-1">
                  {years.map((year) => (
                    <button
                      key={year}
                      onClick={() => {
                        setSelectedYear(year);
                        setShowYearPickerModal(false);
                      }}
                      className={`w-full py-4 rounded-xl border font-black text-base transition-all ${
                        selectedYear === year
                          ? 'bg-brand-red/20 border-brand-red text-white shadow-lg'
                          : 'bg-white/5 border-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-4 border-t border-white/5 bg-black/20 shrink-0">
                <button 
                  onClick={() => {
                    setSelectedYear(null);
                    setShowYearPickerModal(false);
                  }}
                  className="w-full py-4 rounded-xl bg-brand-red/10 text-brand-red font-extrabold uppercase tracking-widest text-[10px] hover:bg-brand-red/20 transition-all border border-brand-red/20"
                >
                  Clear Selection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
