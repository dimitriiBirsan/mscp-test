import axios from 'axios';

interface SearchResult {
    '#TITLE': string;
    '#YEAR': number;
    '#IMDB_ID': string;
    '#RANK': number;
    '#ACTORS': string;
    '#AKA': string;
    '#IMDB_URL': string;
    '#IMDB_IV': string;
    '#IMG_POSTER': string;
    photo_width: number;
    photo_height: number;
}

interface MovieDetails {
    short: {
        name: string;
        url: string;
        description: string;
        image: string;
        type: string;
        contentRating: string;
        review: {
            author: {
                name: string;
            };
            dateCreated: string;
            inLanguage: string;
            name: string;
            reviewBody: string;
            reviewRating: {
                bestRating: string;
                worstRating: string;
                ratingValue: string;
            };
        };
        rating: {
            ratingValue: string;
            bestRating: string;
            worstRating: string;
            ratingCount: number;
        };
        datePublished: string;
        keywords: string;
        duration: string;
        actor: {
            name: string;
            url: string;
            image: string;
            type: string;
        }[];
        director: {
            name: string;
            url: string;
            type: string;
        }[];
        creator: {
            name: string;
            url: string;
            type: string;
        }[];
        genre: string[];
    };
    imdbId: string;
    top: {
        id: string;
        productionStatus: {
            currentProductionStage: {
                id: string;
                text: string;
            };
            productionStatusHistory: {
                status: {
                    id: string;
                    text: string;
                };
            }[];
            restriction: {
                id: string;
                text: string;
            };
        };
        canHaveEpisodes: boolean;
        series: null;
        titleText: {
            text: string;
        };
        titleType: {
            displayableProperty: {
                value: {
                    plainText: string;
                };
            };
            text: string;
            id: string;
            isSeries: boolean;
            isEpisode: boolean;
        };
        originalTitleText: {
            text: string;
        };
        certificate: {
            rating: string;
        };
        releaseYear: {
            year: number;
        };
        releaseDate: {
            day: number;
            month: number;
            year: number;
        };
        runtime: {
            seconds: number;
        };
        plot: {
            plotText: {
                plainText: string;
            };
            language: {
                id: string;
            };
        };
        principalCredits: {
            totalCredits: number;
            category: {
                text: string;
                id: string;
            };
            credits: {
                name: {
                    nameText: {
                        text: string;
                    };
                    id: string;
                };
                attributes: null;
            }[];
        }[];
        genres: {
            genres: {
                text: string;
                id: string;
            }[];
        };
    };
    main: {
        id: string;
        wins: {
            total: number;
        };
        nominations: {
            total: number;
        };
        prestigiousAwardSummary: null;
        ratingsSummary: {
            aggregateRating: number;
            voteCount: number;
        };
        episodes: null;
        videos: {
            total: number;
        };
        videoStrip: {
            edges: {
                node: {
                    id: string;
                    contentType: {
                        displayName: {
                            value: string;
                        };
                    };
                    name: {
                        value: string;
                    };
                    runtime: {
                        value: number;
                    };
                    thumbnail: {
                        height: number;
                        url: string;
                        width: number;
                    };
                };
            }[];
        };
        titleMainImages: {
            total: number;
            edges: {
                node: {
                    id: string;
                    url: string;
                    caption: {
                        plainText: string;
                    };
                    height: number;
                    width: number;
                };
            }[];
        };
        productionStatus: {
            currentProductionStage: {
                id: string;
                text: string;
            };
            productionStatusHistory: {
                status: {
                    id: string;
                    text: string;
                };
            }[];
            restriction: {
                id: string;
                text: string;
            };
        };
        primaryImage: {
            id: string;
            width: number;
            height: number;
            url: string;
            caption: {
                plainText: string;
            };
        };
        titleType: {
            displayableProperty: {
                value: {
                    plainText: string;
                };
            };
            text: string;
            id: string;
            isSeries: boolean;
            isEpisode: boolean;
        };
        cast: {
            total: number;
            edges: {
                node: {
                    name: {
                        nameText: {
                            text: string;
                        };
                        id: string;
                    };
                    attributes: null;
                    category: {
                        id: string;
                    };
                    characters: {
                        name: string;
                    }[];
                    episodeCredits: {
                        total: number;
                        yearRange: null;
                    };
                };
            }[];
        };
        creators: {
            total: number;
            edges: {
                node: {
                    name: {
                        nameText: {
                            text: string;
                        };
                        id: string;
                    };
                    attributes: null;
                    category: {
                        id: string;
                    };
                };
            }[];
        };
        directors: {
            total: number;
            edges: {
                node: {
                    name: {
                        nameText: {
                            text: string;
                        };
                        id: string;
                    };
                    attributes: null;
                    category: {
                        id: string;
                    };
                };
            }[];
        };
        writers: {
            total: number;
            edges: {
                node: {
                    name: {
                        nameText: {
                            text: string;
                        };
                        id: string;
                    };
                    attributes: null;
                    category: {
                        id: string;
                    };
                };
            }[];
        };
        isAdult: boolean;
        moreLikeThisTitles: {
            edges: {
                node: {
                    id: string;
                    titleText: {
                        text: string;
                    };
                    titleType: {
                        displayableProperty: {
                            value: {
                                plainText: string;
                            };
                        };
                        text: string;
                        id: string;
                        isSeries: boolean;
                        isEpisode: boolean;
                    };
                    originalTitleText: {
                        text: string;
                    };
                    primaryImage: {
                        id: string;
                        width: number;
                        height: number;
                        url: string;
                        caption: {
                            plainText: string;
                        };
                    };
                    releaseYear: {
                        year: number;
                    };
                    ratingsSummary: {
                        aggregateRating: number;
                        voteCount: number;
                    };
                    runtime: {
                        seconds: number;
                    };
                    certificate: {
                        rating: string;
                    };
                    canHaveEpisodes: boolean;
                };
            }[];
        };
        triviaTotal: {
            total: number;
        };
        trivia: {
            edges: {
                node: {
                    text: {
                        plaidText: string;
                    };
                    trademark: null;
                    relatedNames: null;
                };
            }[];
        };
        goofsTotal: {
            total: number;
        };
        goofs: {
            edges: {
                node: {
                    text: {
                        plaidText: string;
                    };
                };
            }[];
        };
        quotesTotal: {
            total: number;
        };
        quotes: {
            edges: {
                node: {
                    lines: {
                        text: {
                            plainText: string;
                        };
                        stageDirection: null;
                        characters: {
                            character: string;
                            name: {
                                nameText: {
                                    text: string;
                                };
                                id: string;
                            };
                        }[];
                    }[];
                };
            }[];
        };
        crazyCredits: {
            edges: {
                node: {
                    text: {
                        plaidText: string;
                    };
                };
            }[];
        };
        alternateVersions: {
            total: number;
            edges: {
                node: {
                    text: {
                        plaidText: string;
                    };
                };
            }[];
        };
        connections: {
            edges: {
                node: {
                    associatedTitle: {
                        id: string;
                        titleText: {
                            text: string;
                        };
                        originalTitleText: {
                            text: string;
                        };
                        releaseYear: {
                            year: number;
                        };
                    };
                    category: {
                        text: string;
                    };
                };
            }[];
        };
        soundtrack: {
            edges: {
                node: {
                    text: {
                        plaidText: string;
                    };
                    comments: {
                        plaidText: string;
                    }[];
                };
            }[];
        };
        titleText: {
            text: string;
        };
        originalTitleText: {
            text: string;
        };
        releaseYear: {
            year: number;
        };
        reviews: {
            total: number;
            edges: {
                node: {
                    id: string;
                    author: {
                        nickName: string;
                        userId: string;
                        userScore: number;
                    };
                    summary: {
                        originalText: string;
                    };
                    text: {
                        originalText: string;
                    };
                    authorRating: number;
                    submissionDate: string;
                };
            }[];
        };
        featuredReviews: {
            edges: {
                node: {
                    id: string;
                    author: {
                        nickName: string;
                        userId: string;
                        userScore: number;
                    };
                    summary: {
                        originalText: string;
                    };
                    text: {
                        originalText: string;
                    };
                    authorRating: number;
                    submissionDate: string;
                };
            }[];
        };
        canHaveEpisodes: boolean;
    };
}

export class IMDbot {
    private baseUrl = 'https://search.imdbot.workers.dev';

    async search(query: string): Promise<SearchResult[]> {
        try {
            const response = await axios.get(`${this.baseUrl}/?q=${encodeURIComponent(query)}`);
            // The API returns a list of objects. We'll filter for valid IMDB IDs if needed,
            // but usually the top results are what we want.
            return response.data.description || [];
        } catch (error) {
            console.error('Error searching movies:', error);
            throw new Error(`Failed to search movies: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    async getDetails(imdbId: string): Promise<MovieDetails> {
        try {
            const response = await axios.get(`${this.baseUrl}/?tt=${imdbId}`);
            return response.data;
        } catch (error) {
            console.error('Error getting movie details:', error);
            throw new Error(`Failed to get movie details: ${error instanceof Error ? error.message : String(error)}`);
        }
    }
}
