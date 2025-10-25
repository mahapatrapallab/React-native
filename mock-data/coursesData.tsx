

export type Course={
    id:number,
    name:string,
    types:string[],
    guides:{
        id:any,
        name:string
    }[],
    topics:{
        id:number,
        name:string,
        presenter:string,
        lectures:{
            id:number,
            name:string,
            type:string[]
        }[]
    }[]

}

export const Courses:Course[]=[
    {
        id:0,
        name:'Basic Math - 1',
        types:['basic courses', 'maths', 'science'],
        guides:[
            {
                id:0,
                name:'Rakesh Roshan'
            },
            {
                id:5,
                name:'Family Man'
            },
            {
                id:11,
                name:'Legolas'
            }
        ],
        topics:[
            {
                id:0,
                name:'Coordinate Geometry',
                presenter:'Legolas',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:1,
                name:'Algebra',
                presenter:'Rakesh Roshan',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:2,
                name:'Trigonometry',
                presenter:'Legolas',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:3,
                name:'Calculus',
                presenter:'Rakesh Roshan',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            }
        ]
    },
    {
        id:1,
        name:'Basic Economics - 1',
        types:['basic courses', 'economics', 'commerce','business'],
        guides:[
            {
                id:1,
                name:'Lara Croft'
            },
            {
                id:2,
                name:'Tony Stark'
            },
            {
                id:3,
                name:'Bruce Wayne'
            }
        ],
        topics:[
            {
                id:0,
                name:'Microeconomics',
                presenter:'Lara Croft',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:1,
                name:'Macroeconomics',
                presenter:'Tony Stark',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:2,
                name:'International Economics',
                presenter:'Bruce Wayne',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:3,
                name:'Development Economics',
                presenter:'Lara Croft',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:4,
                name:'Public Economics',
                presenter:'Tony Stark',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            }
        ]
    },
    {
        id:2,
        name:'Basic Physics - 1',
        types:['basic courses', 'physics', 'science', 'engineering'],
        guides:[
            {
                id:4,
                name:'Sherlock Holmes'
            },
            {
                id:6,
                name:'Dr. Strange'
            },
            {
                id:7,
                name:'Hulk'
            }
        ],
        topics:[
            {
                id:0,
                name:'Classical Mechanics',
                presenter:'Sherlock Holmes',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:1,
                name:'Thermodynamics',
                presenter:'Dr. Strange',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:2,
                name:'Electromagnetism',
                presenter:'Hulk',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:3,
                name:'Quantum Mechanics',
                presenter:'Sherlock Holmes',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            }
        ]
    },
    {
        id:3,
        name:'Contemporary History',
        types:['basic courses', 'history', 'social science', 'humanities'],
        guides:[
            {
                id:8,
                name:'Diana Prince'
            },
            {
                id:9,
                name:'Clark Kent'
            },
            {
                id:10,
                name:'Peter Parker'
            }
        ],
        topics:[
            {
                id:0,
                name:'World War I',
                presenter:'Diana Prince',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:1,
                name:'World War II',
                presenter:'Clark Kent',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:2,
                name:'Cold War',
                presenter:'Peter Parker',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:3,
                name:'Post-Cold War Era',
                presenter:'Diana Prince',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:4,
                name:'Globalization',
                presenter:'Clark Kent',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            }
        ]
    },
    {
        id:4,
        name:'Basic Anthropology',
        types:['basic courses', 'anthropology', 'social science', 'humanities'],
        guides:[
            {
                id:12,
                name:'Natasha Romanoff'
            },
            {
                id:13,
                name:'Wanda Maximoff'
            },
            {
                id:14,
                name:'Steve Rogers'
            }
        ],
        topics:[
            {
                id:0,
                name:'Cultural Anthropology',
                presenter:'Natasha Romanoff',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:1,
                name:'Physical Anthropology',
                presenter:'Wanda Maximoff',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:2,
                name:'Archaeology',
                presenter:'Steve Rogers',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            },
            {
                id:3,
                name:'Linguistic Anthropology',
                presenter:'Natasha Romanoff',
                lectures:[
                    {
                        id:1,
                        name:'Introduction & Scope of subject',
                        type:['introduction','explanation']
                    },
                    {
                        id:2,
                        name:'Basic Concepts',
                        type:['explanation','demonstration']
                    },
                    {
                        id:3,
                        name:'Applications in Real Life',
                        type:['explanation','demonstration']
                    },
                    {
                        id:4,
                        name:'Common Doubts & Q&A',
                        type:['Q&A-solving','Common-doubts']
                    }
                ]
            }
        ]
    }
]