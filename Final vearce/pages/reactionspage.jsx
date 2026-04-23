import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReactionCard from '@/components/ReactionCard';
import pb from '@/lib/pocketbaseClient';
import { REACTION_TYPES } from '@/lib/reactionUtils';

const ReactionsPage = () => {
    const [reactions, setReactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalItems, setTotalItems] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    // Filters & Pagination
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedClass, setSelectedClass] = useState('all');
    const [selectedType, setSelectedType] = useState('all');
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState('10');

    useEffect(() => {
        const fetchReactions = async () => {
            setLoading(true);
            try {
                const filterParts = [];

                if (searchQuery) {
                    filterParts.push(`(name ~ "${searchQuery}" || reactants ~ "${searchQuery}" || products ~ "${searchQuery}")`);
                }
                if (selectedClass !== 'all') {
                    filterParts.push(`class_level = ${selectedClass}`);
                }
                if (selectedType !== 'all') {
                    // Approximate the type filter using DB wildcard matching
                    const types = {
                        'Condensation': 'name ~ "Condensation" || name ~ "Aldol" || name ~ "Benzoin" || name ~ "Perkin"',
                        'Substitution': 'name ~ "Substitution" || name ~ "Finkelstein" || name ~ "Swarts" || name ~ "Balz"',
                        'Rearrangement': 'name ~ "Rearrangement" || name ~ "Fries" || name ~ "Hofmann"',
                        'Oxidation': 'name ~ "Oxidation" || name ~ "Etard" || name ~ "Iodoform"',
                        'Reduction': 'name ~ "Reduction" || name ~ "Clemmensen" || name ~ "Rosenmund" || name ~ "Mendius"',
                        'Addition': 'name ~ "Addition"',
                        'Elimination': 'name ~ "Elimination"',
                        'Esterification': 'name ~ "Esterification"',
                        'Coupling': 'name ~ "Coupling" || name ~ "Wurtz" || name ~ "Fittig" || name ~ "Sandmeyer" || name ~ "Gattermann" || name ~ "Kolbe" || name ~ "Reimer"',
                        'Diazotization': 'name ~ "Diazotization"',
                        'Decarboxylation': 'name ~ "Decarboxylation" || name ~ "Hunsdicker"',
                        'Isomerization': 'name ~ "Isomerization"'
                    };
                    if (types[selectedType]) {
                        filterParts.push(`(${types[selectedType]})`);
                    }
                }

                const filterString = filterParts.join(' && ');

                const result = await pb.collection('reactions').getList(page, parseInt(pageSize), {
                    filter: filterString,
                    sort: 'class_level,name',
                    $autoCancel: false
                });

                setReactions(result.items);
                setTotalItems(result.totalItems);
                setTotalPages(result.totalPages);
            } catch (error) {
                console.error('Failed to fetch reactions:', error);
            } finally {
                setLoading(false);
            }
        };

        // Debounce search
        const timer = setTimeout(() => {
            fetchReactions();
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery, selectedClass, selectedType, page, pageSize]);

    // Reset page when filters change
    useEffect(() => {
        setPage(1);
    }, [searchQuery, selectedClass, selectedType, pageSize]);

    const classLevels = ['9', '10', '11', '12'];

    return (
        <>
            <Helmet>
                <title>{`Reactions Database - ChemLab | ${totalItems} Reactions`}</title>
                <meta name="description" content="Explore our comprehensive database of chemistry reactions for Class 9-12. Filter by reaction type, reactants, and grade level." />
            </Helmet>

            <div className="min-h-screen flex flex-col bg-background">
                <Header />

                <main className="flex-1 py-12">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                        {/* Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-10 text-center"
                        >
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance text-foreground tracking-tight">
                                Reactions Database
                            </h1>
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                Filter and discover {totalItems > 0 ? totalItems : ''} chemical reactions including mechanisms, conditions, and real-world uses.
                            </p>
                        </motion.div>

                        {/* Filter Controls */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-card border border-border rounded-2xl p-6 shadow-sm mb-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                {/* Search */}
                                <div className="md:col-span-4 relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                    <Input
                                        type="text"
                                        placeholder="Search name, reactants..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-9"
                                    />
                                </div>

                                {/* Class Filter */}
                                <div className="md:col-span-3">
                                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Class Level" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Classes</SelectItem>
                                            {classLevels.map((level) => (
                                                <SelectItem key={level} value={level}>Class {level}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Type Filter */}
                                <div className="md:col-span-3">
                                    <Select value={selectedType} onValueChange={setSelectedType}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Reaction Type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            {REACTION_TYPES.map((type) => (
                                                <SelectItem key={type} value={type}>{type}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Page Size Filter */}
                                <div className="md:col-span-2">
                                    <Select value={pageSize} onValueChange={setPageSize}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Per Page" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="10">10 / page</SelectItem>
                                            <SelectItem value="25">25 / page</SelectItem>
                                            <SelectItem value="50">50 / page</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </motion.div>

                        {/* Results Grid */}
                        {loading ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                                {[...Array(parseInt(pageSize) || 10)].map((_, i) => (
                                    <div key={i} className="h-56 bg-card border border-border rounded-2xl animate-pulse" />
                                ))}
                            </div>
                        ) : reactions.length > 0 ? (
                            <>
                                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
                                    {reactions.map((reaction, index) => (
                                        <ReactionCard key={reaction.id} reaction={reaction} index={index} />
                                    ))}
                                </div>

                                {/* Pagination Controls */}
                                {totalPages > 1 && (
                                    <div className="flex items-center justify-center gap-2 mt-12">
                                        <Button
                                            variant="outline"
                                            onClick={() => setPage(p => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                        >
                                            Previous
                                        </Button>
                                        <div className="text-sm font-medium text-muted-foreground px-4">
                                            Page {page} of {totalPages}
                                        </div>
                                        <Button
                                            variant="outline"
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page === totalPages}
                                        >
                                            Next
                                        </Button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-24 bg-card border border-border rounded-2xl">
                                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Search className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">No reactions found</h3>
                                <p className="text-muted-foreground">
                                    Try adjusting your search query or filters.
                                </p>
                                <Button
                                    variant="outline"
                                    className="mt-6"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedClass('all');
                                        setSelectedType('all');
                                    }}
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        )}
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default ReactionsPage;