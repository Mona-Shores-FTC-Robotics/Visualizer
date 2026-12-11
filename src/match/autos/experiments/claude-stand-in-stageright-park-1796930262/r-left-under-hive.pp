{
  "version": "2.0.0",
  "timestamp": "2026-12-07T17:21:48.206Z",
  "startPoint": {
    "x": 55.6,
    "y": 7.7,
    "locked": false,
    "headingDeg": 90
  },
  "lines": [
    {
      "id": "line-r-outside-lane-to-right-auto-hive",
      "color": "#76b7b2",
      "name": "to RIGHT_AUTO_HIVE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 59.2,
        "y": 20.9
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 96.1
      }
    },
    {
      "id": "r-wall-flower",
      "color": "#e15759",
      "name": "wall flower to WALL_FLOWER_STAGING",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 23.1,
        "y": 47.2
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 96.1,
        "endDeg": 180
      }
    },
    {
      "id": "r-wall-abort-park",
      "color": "#e15759",
      "name": "wall abort park to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 26,
          "y": 75
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 0
      }
    },
    {
      "id": "link-1",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 23.1,
        "y": 47.2
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 179.99999999999997
      }
    },
    {
      "id": "r-wall-lane-north",
      "color": "#e15759",
      "name": "wall lane north BACKWARD to LEFT_AUTO_OFFSET",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 40.7,
        "y": 121.1
      },
      "controlPoints": [
        {
          "x": 26,
          "y": 60
        },
        {
          "x": 34,
          "y": 92
        },
        {
          "x": 35,
          "y": 100
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.2,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 180,
                "endDeg": 270
              }
            },
            {
              "startProgress": 0.2,
              "endProgress": 0.85,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 270
              }
            },
            {
              "startProgress": 0.85,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 270,
                "endDeg": 298.7
              }
            }
          ]
        }
      }
    },
    {
      "id": "r-left-park",
      "color": "#e15759",
      "name": "left park to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 44,
          "y": 104
        },
        {
          "x": 34,
          "y": 96
        },
        {
          "x": 26,
          "y": 96
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.5,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 298.7,
                "endDeg": 360
              }
            },
            {
              "startProgress": 0.5,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 360
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-2",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 40.7,
        "y": 121.1
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 298.70000000000005
      }
    },
    {
      "id": "r-loff-turn",
      "color": "#59a14f",
      "name": "LEFT_AUTO_OFFSET: turn the intake to the LOADING ZONE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 40.2,
        "y": 120.8
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
        "endDeg": 215
      }
    },
    {
      "id": "r-catch-park",
      "color": "#e15759",
      "name": "NECTAR_LEFT_CATCH park to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 44,
          "y": 104
        },
        {
          "x": 34,
          "y": 96
        },
        {
          "x": 26,
          "y": 96
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.5,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 215,
                "endDeg": 360
              }
            },
            {
              "startProgress": 0.5,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 360
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-3",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 40.2,
        "y": 120.8
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 214.99999999999994
      }
    },
    {
      "id": "r-scoring-flower",
      "color": "#e15759",
      "name": "NECTAR_LEFT_CATCH to SCORING_FLOWER_STAGING",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 215,
        "endDeg": 90
      }
    },
    {
      "id": "r-flower-abort-park",
      "color": "#e15759",
      "name": "flower abort park to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 38,
          "y": 112.6
        },
        {
          "x": 31.8,
          "y": 94.1
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 0
      }
    },
    {
      "id": "link-4",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "r-wall-lane-south",
      "color": "#e15759",
      "name": "BACKWARD to RIGHT_AUTO_CLOSE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 36.3,
        "y": 19.6
      },
      "controlPoints": [
        {
          "x": 40.161082294357726,
          "y": 115.36881538786261
        },
        {
          "x": 25,
          "y": 102
        },
        {
          "x": 29.167892456054684,
          "y": 41.87250996015936
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.8,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.8,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 63.8
              }
            }
          ]
        }
      }
    },
    {
      "id": "r-garden-abort-park",
      "color": "#e15759",
      "name": "garden abort park to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 28
        },
        {
          "x": 30,
          "y": 60
        },
        {
          "x": 30,
          "y": 92
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.3,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 270,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.3,
              "endProgress": 0.75,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.75,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 0
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-5",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 36.3,
        "y": 19.6
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 63.80000000000001
      }
    },
    {
      "id": "r-right-park",
      "color": "#e15759",
      "name": "wall lane park to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 27,
          "y": 44
        },
        {
          "x": 28,
          "y": 78
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.2,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 61,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.2,
              "endProgress": 0.7,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 0
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-6",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 36.3,
        "y": 19.6
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 63.80000000000001
      }
    },
    {
      "id": "r-close-turn2",
      "color": "#59a14f",
      "name": "RIGHT_AUTO_CLOSE: turn the intake to the LOADING ZONE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 17
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 63.8,
        "endDeg": 109
      }
    },
    {
      "id": "r-turn2-guard",
      "color": "#e15759",
      "name": "guard after the turn: NECTAR_RIGHT_CATCH up the wall lane to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 27,
          "y": 44
        },
        {
          "x": 28,
          "y": 78
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.2,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 109,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.2,
              "endProgress": 0.7,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 0
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-7",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 17
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 108.99999999999999
      }
    },
    {
      "id": "r-turn2-park-fired",
      "color": "#e15759",
      "name": "NECTAR 2 fired: NECTAR_RIGHT_CATCH up the wall lane to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 27,
          "y": 44
        },
        {
          "x": 28,
          "y": 78
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.2,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 109,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.2,
              "endProgress": 0.7,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 0
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-8",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 17
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 108.99999999999999
      }
    },
    {
      "id": "r-turn2-park-kept",
      "color": "#e15759",
      "name": "NECTAR 2 kept (RIGHT down): NECTAR_RIGHT_CATCH up the wall lane to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 27,
          "y": 44
        },
        {
          "x": 28,
          "y": 78
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.2,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 109,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.2,
              "endProgress": 0.7,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 0
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-9",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 17
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 108.99999999999999
      }
    },
    {
      "id": "r-turn2-park-none",
      "color": "#e15759",
      "name": "No NECTAR 2: NECTAR_RIGHT_CATCH up the wall lane to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 27,
          "y": 44
        },
        {
          "x": 28,
          "y": 78
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.2,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 109,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.2,
              "endProgress": 0.7,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 0
              }
            }
          ]
        }
      }
    }
  ],
  "shapes": [
    {
      "id": "biobuzz-red-hive",
      "name": "Red HIVE",
      "vertices": [
        {
          "x": 46,
          "y": 50
        },
        {
          "x": 48.6,
          "y": 50
        },
        {
          "x": 48.6,
          "y": 91.4
        },
        {
          "x": 46,
          "y": 91.4
        }
      ],
      "color": "#dc2626",
      "fillColor": "#ff6b6b"
    },
    {
      "id": "biobuzz-blue-hive",
      "name": "Blue HIVE",
      "vertices": [
        {
          "x": 96.5,
          "y": 91.4
        },
        {
          "x": 93.9,
          "y": 91.4
        },
        {
          "x": 93.9,
          "y": 50
        },
        {
          "x": 96.5,
          "y": 50
        }
      ],
      "color": "#2563eb",
      "fillColor": "#60a5fa"
    },
    {
      "id": "biobuzz-flower-top",
      "name": "Scoring-Side FLOWER",
      "vertices": [
        {
          "x": 43.4,
          "y": 141.5
        },
        {
          "x": 50.1,
          "y": 141.5
        },
        {
          "x": 50.1,
          "y": 139.4
        },
        {
          "x": 46.75,
          "y": 137.7
        },
        {
          "x": 43.4,
          "y": 139.4
        }
      ],
      "color": "#dc2626",
      "fillColor": "#ff6b6b"
    },
    {
      "id": "biobuzz-flower-right",
      "name": "Blue Alliance FLOWER",
      "vertices": [
        {
          "x": 141.5,
          "y": 98.1
        },
        {
          "x": 139.4,
          "y": 98.1
        },
        {
          "x": 137.7,
          "y": 94.75
        },
        {
          "x": 139.4,
          "y": 91.4
        },
        {
          "x": 141.5,
          "y": 91.4
        }
      ],
      "color": "#2563eb",
      "fillColor": "#60a5fa"
    },
    {
      "id": "biobuzz-flower-bottom",
      "name": "Audience-Side FLOWER",
      "vertices": [
        {
          "x": 91.15,
          "y": 0
        },
        {
          "x": 97.8,
          "y": 0
        },
        {
          "x": 97.8,
          "y": 2.1
        },
        {
          "x": 94.5,
          "y": 3.8
        },
        {
          "x": 91.15,
          "y": 2.1
        }
      ],
      "color": "#2563eb",
      "fillColor": "#60a5fa"
    },
    {
      "id": "biobuzz-flower-left",
      "name": "Red Alliance FLOWER",
      "vertices": [
        {
          "x": 0,
          "y": 50.35
        },
        {
          "x": 2.1,
          "y": 50.35
        },
        {
          "x": 3.8,
          "y": 47
        },
        {
          "x": 2.1,
          "y": 43.65
        },
        {
          "x": 0,
          "y": 43.65
        }
      ],
      "color": "#dc2626",
      "fillColor": "#ff6b6b"
    }
  ],
  "sequence": [
    {
      "kind": "path",
      "lineId": "line-r-outside-lane-to-right-auto-hive"
    },
    {
      "kind": "path",
      "lineId": "r-wall-flower"
    },
    {
      "kind": "path",
      "lineId": "r-wall-abort-park"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "r-wall-lane-north"
    },
    {
      "kind": "path",
      "lineId": "r-left-park"
    },
    {
      "kind": "path",
      "lineId": "link-2"
    },
    {
      "kind": "path",
      "lineId": "r-loff-turn"
    },
    {
      "kind": "path",
      "lineId": "r-catch-park"
    },
    {
      "kind": "path",
      "lineId": "link-3"
    },
    {
      "kind": "path",
      "lineId": "r-scoring-flower"
    },
    {
      "kind": "path",
      "lineId": "r-flower-abort-park"
    },
    {
      "kind": "path",
      "lineId": "link-4"
    },
    {
      "kind": "path",
      "lineId": "r-wall-lane-south"
    },
    {
      "kind": "path",
      "lineId": "r-garden-abort-park"
    },
    {
      "kind": "path",
      "lineId": "link-5"
    },
    {
      "kind": "path",
      "lineId": "r-right-park"
    },
    {
      "kind": "path",
      "lineId": "link-6"
    },
    {
      "kind": "path",
      "lineId": "r-close-turn2"
    },
    {
      "kind": "path",
      "lineId": "r-turn2-guard"
    },
    {
      "kind": "path",
      "lineId": "link-7"
    },
    {
      "kind": "path",
      "lineId": "r-turn2-park-fired"
    },
    {
      "kind": "path",
      "lineId": "link-8"
    },
    {
      "kind": "path",
      "lineId": "r-turn2-park-kept"
    },
    {
      "kind": "path",
      "lineId": "link-9"
    },
    {
      "kind": "path",
      "lineId": "r-turn2-park-none"
    }
  ],
  "fieldPoints": [],
  "robot": {
    "forwardVelocity": 75,
    "strafeVelocity": 65,
    "aVelocity": 3.141592653589793,
    "kFriction": 0.1,
    "rLength": 15.44,
    "rWidth": 16,
    "rForward": 0,
    "safetyMargin": 1,
    "maxVelocity": 50,
    "maxAcceleration": 50,
    "maxDeceleration": 50,
    "features": [
      {
        "name": "FLOWER poker",
        "length": 1.5,
        "width": 1.5,
        "forward": 8.5,
        "left": 0,
        "collides": true
      }
    ]
  },
  "activePaths": [],
  "auto": {
    "version": 1,
    "drawnFor": "RED",
    "registry": {
      "actions": [
        "LaunchAll",
        "LaunchAllAimed",
        "PickFlower",
        "GardenGather",
        "LaunchOne",
        "SpinUp",
        "LaunchOneAimed",
        "CatchNectar",
        "CallNectar"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "CellUp",
        "CellLastSeenUp",
        "Tip",
        "CameraBlind",
        "Always",
        "NectarIn"
      ],
      "events": [
        "Tip"
      ],
      "typicalS": {
        "LaunchAll": 2.5,
        "PickFlower": 4,
        "GardenGather": 3,
        "LaunchOne": 0.5,
        "SpinUp": 0.1,
        "LaunchOneAimed": 1.2,
        "CatchNectar": 0.6,
        "LaunchAllAimed": 2.5,
        "CallNectar": 0.1
      }
    },
    "points": {
      "RIGHT_START": [
        55.6,
        7.7,
        90
      ],
      "WALL_FLOWER_STAGING": [
        23.1,
        47.2,
        180
      ],
      "LEFT_AUTO_OFFSET": [
        40.7,
        121.1,
        298.7
      ],
      "RIGHT_PARK": [
        14.5,
        96,
        0
      ],
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ],
      "RIGHT_AUTO_CLOSE": [
        36.3,
        19.6,
        63.8
      ],
      "RIGHT_AUTO_HIVE": [
        59.2,
        20.9,
        96.1
      ],
      "NECTAR_LEFT_CATCH": [
        40.2,
        120.8,
        215
      ],
      "NECTAR_RIGHT_CATCH": [
        32.1,
        17,
        109
      ]
    },
    "pathEnds": {
      "r-wall-flower": "WALL_FLOWER_STAGING",
      "r-wall-lane-north": "LEFT_AUTO_OFFSET",
      "r-left-park": "RIGHT_PARK",
      "r-wall-abort-park": "RIGHT_PARK",
      "r-garden-abort-park": "RIGHT_PARK",
      "r-scoring-flower": "SCORING_FLOWER_STAGING",
      "r-wall-lane-south": "RIGHT_AUTO_CLOSE",
      "r-right-park": "RIGHT_PARK",
      "r-flower-abort-park": "RIGHT_PARK",
      "line-r-outside-lane-to-right-auto-hive": "RIGHT_AUTO_HIVE",
      "r-loff-turn": "NECTAR_LEFT_CATCH",
      "r-catch-park": "RIGHT_PARK",
      "r-close-turn2": "NECTAR_RIGHT_CATCH",
      "r-turn2-guard": "RIGHT_PARK",
      "r-turn2-park-fired": "RIGHT_PARK",
      "r-turn2-park-kept": "RIGHT_PARK",
      "r-turn2-park-none": "RIGHT_PARK"
    },
    "cards": [
      {
        "id": "R-spin",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-r-outside-lane-to-right-auto-hive",
        "kind": "path",
        "lineId": "line-r-outside-lane-to-right-auto-hive",
        "park": false
      },
      {
        "id": "R-launch-preloads",
        "kind": "action",
        "name": "LaunchAll"
      },
      {
        "id": "card-r-wall-flower",
        "kind": "path",
        "lineId": "r-wall-flower",
        "park": false
      },
      {
        "id": "R-pick-wall",
        "kind": "action",
        "name": "PickFlower",
        "timeoutS": 4.5
      },
      {
        "id": "card-r-wall-lane-north",
        "kind": "path",
        "lineId": "r-wall-lane-north",
        "park": false
      },
      {
        "id": "R-wait-left",
        "kind": "firstOf",
        "label": "LEFT up before 14 s, otherwise park",
        "rows": [
          {
            "afterMs": 14000,
            "matchClock": true,
            "cards": [
              {
                "id": "card-r-left-park-timeout",
                "kind": "path",
                "lineId": "r-left-park",
                "park": true
              }
            ]
          },
          {
            "when": [
              "LeftCellUp"
            ],
            "cards": [
              {
                "id": "R-callnectar1",
                "kind": "action",
                "name": "CallNectar"
              },
              {
                "id": "card-r-loff-turn",
                "kind": "path",
                "lineId": "r-loff-turn",
                "park": false
              },
              {
                "id": "R-launch-left",
                "kind": "action",
                "name": "LaunchAllAimed",
                "timeoutS": 1
              },
              {
                "id": "R-n1-in",
                "kind": "firstOf",
                "label": "NECTAR 1 already in, from the roll during the volley? (fire it at LEFT; else hold for it)",
                "rows": [
                  {
                    "when": [
                      "NectarIn"
                    ],
                    "cards": [
                      {
                        "id": "R-n1-in-cell",
                        "kind": "firstOf",
                        "label": "LEFT still up? (fire the NECTAR that came in during the volley)",
                        "rows": [
                          {
                            "when": [
                              "CellLastSeenUp"
                            ],
                            "cards": [
                              {
                                "id": "R-n1-in-shot",
                                "kind": "action",
                                "name": "LaunchOneAimed"
                              }
                            ]
                          },
                          {
                            "afterMs": 150,
                            "cards": []
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "afterMs": 0,
                    "cards": [
                      {
                        "id": "R-hold1",
                        "kind": "firstOf",
                        "label": "Hold for NECTAR 1 (TIP 1 earned it), intake on: until it is in, or 14.8 s",
                        "rows": [
                          {
                            "when": [
                              "NectarIn"
                            ],
                            "cards": [
                              {
                                "id": "R-check-n1",
                                "kind": "firstOf",
                                "label": "LEFT still up, and before 14.8 s? (fire NECTAR 1 at LEFT: TIP 2's spare; later, it rides to RIGHT)",
                                "rows": [
                                  {
                                    "afterMs": 14800,
                                    "matchClock": true,
                                    "cards": []
                                  },
                                  {
                                    "when": [
                                      "CellLastSeenUp"
                                    ],
                                    "cards": [
                                      {
                                        "id": "R-launchone-left",
                                        "kind": "action",
                                        "name": "LaunchOneAimed"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "afterMs": 14800,
                            "matchClock": true,
                            "cards": []
                          }
                        ],
                        "alongside": "CatchNectar"
                      }
                    ]
                  }
                ]
              },
              {
                "id": "R-time-for-third",
                "kind": "firstOf",
                "label": "LEFT volley done before 17 s, otherwise park",
                "rows": [
                  {
                    "afterMs": 17000,
                    "matchClock": true,
                    "cards": [
                      {
                        "id": "card-r-left-park-late",
                        "kind": "path",
                        "lineId": "r-catch-park",
                        "park": true
                      }
                    ]
                  },
                  {
                    "when": [
                      "CellLastSeenUp"
                    ],
                    "cards": [
                      {
                        "id": "card-r-scoring-flower",
                        "kind": "path",
                        "lineId": "r-scoring-flower",
                        "park": false
                      },
                      {
                        "id": "R-pick-scoring",
                        "kind": "action",
                        "name": "PickFlower",
                        "timeoutS": 4.5
                      },
                      {
                        "id": "R-hold-garden-exit",
                        "kind": "firstOf",
                        "label": "L has left the GARDEN: go at 18.6 s",
                        "rows": [
                          {
                            "afterMs": 18600,
                            "matchClock": true,
                            "cards": []
                          }
                        ]
                      },
                      {
                        "id": "card-r-wall-lane-south",
                        "kind": "path",
                        "lineId": "r-wall-lane-south",
                        "park": false
                      },
                      {
                        "id": "R-wait-right",
                        "kind": "firstOf",
                        "label": "RIGHT up before 26 s, otherwise park",
                        "rows": [
                          {
                            "afterMs": 26000,
                            "matchClock": true,
                            "cards": [
                              {
                                "id": "card-r-right-park-timeout",
                                "kind": "path",
                                "lineId": "r-right-park",
                                "park": true
                              }
                            ]
                          },
                          {
                            "when": [
                              "RightCellUp"
                            ],
                            "cards": [
                              {
                                "id": "R-callnectar2",
                                "kind": "action",
                                "name": "CallNectar"
                              },
                              {
                                "id": "card-r-close-turn2",
                                "kind": "path",
                                "lineId": "r-close-turn2",
                                "park": false
                              },
                              {
                                "id": "R-launch-right",
                                "kind": "action",
                                "name": "LaunchAllAimed"
                              },
                              {
                                "id": "R-hold2",
                                "kind": "firstOf",
                                "label": "Hold for NECTAR 2 (TIP 2 earned it), intake on: until it is in, or 26.0 s",
                                "rows": [
                                  {
                                    "when": [
                                      "NectarIn"
                                    ],
                                    "cards": [
                                      {
                                        "id": "R-check-n2",
                                        "kind": "firstOf",
                                        "label": "RIGHT still up? (fire NECTAR 2 at RIGHT: TIP 3's spare)",
                                        "rows": [
                                          {
                                            "when": [
                                              "CellLastSeenUp"
                                            ],
                                            "cards": [
                                              {
                                                "id": "R-launchone-right",
                                                "kind": "action",
                                                "name": "LaunchOneAimed"
                                              },
                                              {
                                                "id": "card-r-turn2-park-fired",
                                                "kind": "path",
                                                "lineId": "r-turn2-park-fired",
                                                "park": true
                                              }
                                            ]
                                          },
                                          {
                                            "afterMs": 150,
                                            "cards": [
                                              {
                                                "id": "card-r-turn2-park-kept",
                                                "kind": "path",
                                                "lineId": "r-turn2-park-kept",
                                                "park": true
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "afterMs": 26000,
                                    "matchClock": true,
                                    "cards": [
                                      {
                                        "id": "card-r-turn2-park-none",
                                        "kind": "path",
                                        "lineId": "r-turn2-park-none",
                                        "park": true
                                      }
                                    ]
                                  }
                                ],
                                "alongside": "CatchNectar"
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ],
    "startAt": "RIGHT_START",
    "linkPaths": [
      "link-1",
      "link-2",
      "link-3",
      "link-4",
      "link-5",
      "link-6",
      "link-7",
      "link-8",
      "link-9"
    ],
    "parkFrom": {
      "card-r-wall-flower": "r-wall-abort-park",
      "card-r-wall-lane-north": "r-left-park",
      "card-r-scoring-flower": "r-flower-abort-park",
      "card-r-wall-lane-south": "r-garden-abort-park",
      "card-r-loff-turn": "r-catch-park",
      "card-r-close-turn2": "r-turn2-guard"
    },
    "teamSpots": [
      "LEFT_AUTO_OFFSET",
      "NECTAR_LEFT_CATCH",
      "NECTAR_RIGHT_CATCH",
      "RIGHT_AUTO_HIVE",
      "RIGHT_PARK",
      "RIGHT_START",
      "SCORING_FLOWER_STAGING",
      "WALL_FLOWER_STAGING"
    ],
    "exportName": "R-LeftUnderHive"
  }
}