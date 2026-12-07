{
  "version": "2.0.0",
  "timestamp": "2026-12-07T18:32:30.379Z",
  "startPoint": {
    "x": 62.3,
    "y": 133.8,
    "locked": false,
    "headingDeg": 270
  },
  "lines": [
    {
      "id": "line-mw0c4s2s-i6yeu6",
      "color": "#76b7b2",
      "name": "LEFT_START straight down, then to L_NOCROSS_OBSERVE: camera toward LEFT (clear of the SCORING FLOWER)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 47.4,
        "y": 119.3
      },
      "controlPoints": [
        {
          "x": 62.3,
          "y": 117.8
        },
        {
          "x": 52,
          "y": 119.3
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 270,
        "endDeg": 290,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.35,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 270
              }
            },
            {
              "startProgress": 0.35,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 270,
                "endDeg": 290
              }
            }
          ]
        }
      }
    },
    {
      "id": "lnc-observe-park",
      "color": "#59a14f",
      "name": "L_NOCROSS_OBSERVE to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 290,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 290,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-1",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 47.4,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 290
      }
    },
    {
      "id": "lnc-observe-to-flower",
      "color": "#59a14f",
      "name": "Turn in place to the SCORING FLOWER at L_NOCROSS_OBSERVE",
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
        "startDeg": 290,
        "endDeg": 90
      }
    },
    {
      "id": "line-mw0c4s32-ave4gg",
      "color": "#e15759",
      "name": "SCORING_FLOWER_STAGING park (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 90,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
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
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 450
      }
    },
    {
      "id": "lnc-flower-to-catch",
      "color": "#59a14f",
      "name": "After the pick: turn in place to L_NOCROSS_CATCH, intake to the human player",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 47.4,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 208
      }
    },
    {
      "id": "lnc-catch-park",
      "color": "#59a14f",
      "name": "L_NOCROSS_CATCH to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 208,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 208,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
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
        "x": 47.4,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 290
      }
    },
    {
      "id": "line-mw0eq8bt-go9gl6",
      "color": "#b07aa1",
      "name": "No TIP 1: from L_NOCROSS_OBSERVE under the HIVE to RIGHT_AUTO_FIX_TIP",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 55.3,
        "y": 25.7
      },
      "controlPoints": [
        {
          "x": 58,
          "y": 108
        },
        {
          "x": 66.5,
          "y": 74
        },
        {
          "x": 58.7,
          "y": 27
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 290,
        "endDeg": 90,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.05,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 290,
                "endDeg": 290
              }
            },
            {
              "startProgress": 0.05,
              "endProgress": 0.3,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 290,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.3,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 90
              }
            }
          ]
        }
      }
    },
    {
      "id": "line-mw0rkae5-kh7tv8",
      "color": "#4e79a7",
      "name": "RIGHT_AUTO_FIX_TIP park under the HIVE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [
        {
          "x": 60,
          "y": 50
        },
        {
          "x": 66,
          "y": 80
        },
        {
          "x": 65,
          "y": 105
        },
        {
          "x": 62,
          "y": 122
        },
        {
          "x": 40,
          "y": 122
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 90,
        "endDeg": 0,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.75,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.75,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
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
      "id": "link-4",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 55.3,
        "y": 25.7
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "line-lnc-fixtip-to-scoring-flower",
      "color": "#4e79a7",
      "name": "under the HIVE to SCORING_FLOWER_STAGING",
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
      "controlPoints": [
        {
          "x": 58.7,
          "y": 40
        },
        {
          "x": 66,
          "y": 73
        },
        {
          "x": 62.725521669341894,
          "y": 112.90208667736758
        }
      ],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "line-mw0c4s2t-m8fs6x",
      "color": "#f28e2b",
      "name": "to LEFT_AUTO_HIVE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 268.9
      }
    },
    {
      "id": "line-mw0c4s32-8noomj",
      "color": "#9c755f",
      "name": "LEFT_AUTO_HIVE park (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 268.1,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.1,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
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
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 268.9
      }
    },
    {
      "id": "line-lnc-park-1",
      "color": "#9c755f",
      "name": "to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 268.9,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.9,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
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
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 268.9
      }
    },
    {
      "id": "line-lnc-park-2",
      "color": "#9c755f",
      "name": "to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 268.9,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.9,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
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
        "x": 55.3,
        "y": 25.7
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "line-mwbksy73-ypsvit",
      "color": "#4e79a7",
      "name": "to LEFT_AUTO_HIVE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [
        {
          "x": 58.7,
          "y": 27
        },
        {
          "x": 68.26574509695736,
          "y": 72.987287864473
        },
        {
          "x": 52,
          "y": 94
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 90,
        "endDeg": 268.9,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.7,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 0.92,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 268.9
              }
            },
            {
              "startProgress": 0.92,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.9,
                "endDeg": 268.9
              }
            }
          ]
        }
      }
    },
    {
      "id": "line-mw0c4s2t-ne8h5h",
      "color": "#f28e2b",
      "name": "to SCORING_FLOWER_STAGING",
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
        "startDeg": 268.9,
        "endDeg": 90
      }
    },
    {
      "id": "link-8",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 268.9
      }
    },
    {
      "id": "line-lnc-park-3",
      "color": "#9c755f",
      "name": "to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 268.9,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.9,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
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
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 268.9
      }
    },
    {
      "id": "line-lnc-park-4",
      "color": "#9c755f",
      "name": "to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 268.9,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.9,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-10",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 268.9
      }
    },
    {
      "id": "line-lnc-park-5",
      "color": "#9c755f",
      "name": "to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 268.1,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 268.1,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-11",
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
        "degrees": 450
      }
    },
    {
      "id": "lnc-flower-shot",
      "color": "#59a14f",
      "name": "After the pick: turn camera toward LEFT at L_NOCROSS_OBSERVE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 47.4,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 290
      }
    },
    {
      "id": "link-12",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": -175
      }
    },
    {
      "id": "lnc-shot-park",
      "color": "#59a14f",
      "name": "NECTAR_LEFT_CATCH to LEFT_PARK (nose first)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "piecewise",
        "startDeg": 215,
        "endDeg": 185,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.4,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 215,
                "endDeg": 185
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 185
              }
            }
          ]
        }
      }
    },
    {
      "id": "link-13",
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
        "degrees": 215
      }
    },
    {
      "id": "lnc-observe-receive",
      "color": "#59a14f",
      "name": "TIP 1 seen: turn to NECTAR_LEFT_CATCH for the roll",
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
        "startDeg": 290,
        "endDeg": 215
      }
    },
    {
      "id": "lnc-catch-to-observe",
      "color": "#59a14f",
      "name": "NECTAR_LEFT_CATCH back to L_NOCROSS_OBSERVE: camera toward LEFT",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 47.4,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 215,
        "endDeg": 290
      }
    },
    {
      "id": "link-14",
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
        "degrees": 90
      }
    },
    {
      "id": "lnc-shot-flower",
      "color": "#59a14f",
      "name": "Turn to the SCORING FLOWER from NECTAR_LEFT_CATCH",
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
      "lineId": "line-mw0c4s2s-i6yeu6"
    },
    {
      "kind": "path",
      "lineId": "lnc-observe-park"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "lnc-observe-to-flower"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s32-ave4gg"
    },
    {
      "kind": "path",
      "lineId": "link-2"
    },
    {
      "kind": "path",
      "lineId": "lnc-flower-to-catch"
    },
    {
      "kind": "path",
      "lineId": "lnc-catch-park"
    },
    {
      "kind": "path",
      "lineId": "link-3"
    },
    {
      "kind": "path",
      "lineId": "line-mw0eq8bt-go9gl6"
    },
    {
      "kind": "path",
      "lineId": "line-mw0rkae5-kh7tv8"
    },
    {
      "kind": "path",
      "lineId": "link-4"
    },
    {
      "kind": "path",
      "lineId": "line-lnc-fixtip-to-scoring-flower"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s2t-m8fs6x"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s32-8noomj"
    },
    {
      "kind": "path",
      "lineId": "link-5"
    },
    {
      "kind": "path",
      "lineId": "line-lnc-park-1"
    },
    {
      "kind": "path",
      "lineId": "link-6"
    },
    {
      "kind": "path",
      "lineId": "line-lnc-park-2"
    },
    {
      "kind": "path",
      "lineId": "link-7"
    },
    {
      "kind": "path",
      "lineId": "line-mwbksy73-ypsvit"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s2t-ne8h5h"
    },
    {
      "kind": "path",
      "lineId": "link-8"
    },
    {
      "kind": "path",
      "lineId": "line-lnc-park-3"
    },
    {
      "kind": "path",
      "lineId": "link-9"
    },
    {
      "kind": "path",
      "lineId": "line-lnc-park-4"
    },
    {
      "kind": "path",
      "lineId": "link-10"
    },
    {
      "kind": "path",
      "lineId": "line-lnc-park-5"
    },
    {
      "kind": "path",
      "lineId": "link-11"
    },
    {
      "kind": "path",
      "lineId": "lnc-flower-shot"
    },
    {
      "kind": "path",
      "lineId": "link-12"
    },
    {
      "kind": "path",
      "lineId": "lnc-shot-park"
    },
    {
      "kind": "path",
      "lineId": "link-13"
    },
    {
      "kind": "path",
      "lineId": "lnc-observe-receive"
    },
    {
      "kind": "path",
      "lineId": "lnc-catch-to-observe"
    },
    {
      "kind": "path",
      "lineId": "link-14"
    },
    {
      "kind": "path",
      "lineId": "lnc-shot-flower"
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
      "LEFT_START": [
        62.3,
        133.8,
        270
      ],
      "LEFT_AUTO_HIVE": [
        61.4,
        120.45,
        268.9
      ],
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ],
      "LEFT_PARK": [
        14.5,
        120,
        0
      ],
      "RIGHT_AUTO_FIX_TIP": [
        55.3,
        25.7,
        90
      ],
      "L_NOCROSS_OBSERVE": [
        47.4,
        119.3,
        290
      ],
      "NECTAR_LEFT_CATCH": [
        40.2,
        120.8,
        215
      ],
      "L_NOCROSS_CATCH": [
        47.4,
        119.3,
        208
      ]
    },
    "pathEnds": {
      "line-mw0c4s2s-i6yeu6": "L_NOCROSS_OBSERVE",
      "line-mw0c4s2t-ne8h5h": "SCORING_FLOWER_STAGING",
      "line-mw0c4s2t-m8fs6x": "LEFT_AUTO_HIVE",
      "line-mw0c4s32-8noomj": "LEFT_PARK",
      "line-mw0c4s32-ave4gg": "LEFT_PARK",
      "line-mw0eq8bt-go9gl6": "RIGHT_AUTO_FIX_TIP",
      "line-mw0rkae5-kh7tv8": "LEFT_PARK",
      "line-mwbksy73-ypsvit": "LEFT_AUTO_HIVE",
      "line-lnc-fixtip-to-scoring-flower": "SCORING_FLOWER_STAGING",
      "line-lnc-park-1": "LEFT_PARK",
      "line-lnc-park-2": "LEFT_PARK",
      "line-lnc-park-3": "LEFT_PARK",
      "line-lnc-park-4": "LEFT_PARK",
      "line-lnc-park-5": "LEFT_PARK",
      "lnc-shot-park": "LEFT_PARK",
      "lnc-shot-flower": "SCORING_FLOWER_STAGING",
      "lnc-flower-shot": "L_NOCROSS_OBSERVE",
      "lnc-observe-receive": "NECTAR_LEFT_CATCH",
      "lnc-observe-park": "LEFT_PARK",
      "lnc-catch-to-observe": "L_NOCROSS_OBSERVE",
      "lnc-observe-to-flower": "SCORING_FLOWER_STAGING",
      "lnc-flower-to-catch": "L_NOCROSS_CATCH",
      "lnc-catch-park": "LEFT_PARK"
    },
    "cards": [
      {
        "id": "c-mw0c4s2r-jo6tm",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-mw0c4s2s-oo8yq",
        "kind": "path",
        "lineId": "line-mw0c4s2s-i6yeu6",
        "park": false
      },
      {
        "id": "c-mw0c4s2s-ptffv",
        "kind": "firstOf",
        "label": "Wait for TIP or CELL up",
        "rows": [
          {
            "when": [
              "CellUp"
            ],
            "cards": [
              {
                "id": "c-mwdn0a03-lnv2c",
                "kind": "firstOf",
                "label": "LEFT CELL up?",
                "rows": [
                  {
                    "when": [
                      "CellUp"
                    ],
                    "cards": [
                      {
                        "id": "lnc-preloads-aimed",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "lnc-turn-flower",
                        "kind": "path",
                        "lineId": "lnc-observe-to-flower",
                        "park": false
                      },
                      {
                        "id": "lnc-pick-flower",
                        "kind": "action",
                        "name": "PickFlower",
                        "timeoutS": 8
                      },
                      {
                        "id": "lnc-turn-catch",
                        "kind": "path",
                        "lineId": "lnc-flower-to-catch",
                        "park": false
                      },
                      {
                        "id": "lnc-final-cell",
                        "kind": "firstOf",
                        "label": "LEFT still up? (last seen: the SCORING FLOWER's POLLEN, the light at ball 1)",
                        "rows": [
                          {
                            "when": [
                              "CellLastSeenUp"
                            ],
                            "cards": [
                              {
                                "id": "lnc-flower-aimed",
                                "kind": "action",
                                "name": "LaunchAllAimed"
                              },
                              {
                                "id": "lnc-n1-call",
                                "kind": "action",
                                "name": "CallNectar"
                              },
                              {
                                "id": "lnc-n1-hold",
                                "kind": "firstOf",
                                "label": "NECTAR 1 in? (rolled from ball 1 of the volley, at most 2 s)",
                                "rows": [
                                  {
                                    "when": [
                                      "NectarIn"
                                    ],
                                    "cards": [
                                      {
                                        "id": "lnc-n1-cell",
                                        "kind": "firstOf",
                                        "label": "LEFT still up? (fire NECTAR 1 at LEFT)",
                                        "rows": [
                                          {
                                            "when": [
                                              "CellLastSeenUp"
                                            ],
                                            "cards": [
                                              {
                                                "id": "lnc-n1-shot",
                                                "kind": "action",
                                                "name": "LaunchOneAimed"
                                              }
                                            ]
                                          },
                                          {
                                            "afterMs": 750,
                                            "cards": []
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "afterMs": 2000,
                                    "cards": []
                                  }
                                ],
                                "alongside": "CatchNectar"
                              },
                              {
                                "id": "lnc-n2-call",
                                "kind": "action",
                                "name": "CallNectar"
                              },
                              {
                                "id": "lnc-n2-hold",
                                "kind": "firstOf",
                                "label": "NECTAR 2 (after TIP 2): receive until 28.3 s, keep it for TeleOp",
                                "rows": [
                                  {
                                    "when": [
                                      "NectarIn"
                                    ],
                                    "cards": []
                                  },
                                  {
                                    "afterMs": 28300,
                                    "matchClock": true,
                                    "cards": []
                                  }
                                ],
                                "alongside": "CatchNectar"
                              },
                              {
                                "id": "lnc-n2-park",
                                "kind": "path",
                                "lineId": "lnc-catch-park",
                                "park": true
                              }
                            ]
                          },
                          {
                            "afterMs": 23000,
                            "matchClock": true,
                            "cards": [
                              {
                                "id": "lnc-park-timeout",
                                "kind": "path",
                                "lineId": "lnc-catch-park",
                                "park": true
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "afterMs": 23000,
                    "matchClock": true,
                    "cards": [
                      {
                        "id": "c-mwdn0a03-lnp2c",
                        "kind": "path",
                        "lineId": "lnc-observe-park",
                        "park": true
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "afterMs": 9000,
            "matchClock": true,
            "adjustable": true,
            "tip": 1,
            "cards": [
              {
                "id": "c-lnc-then",
                "kind": "firstOf",
                "label": "if no TIP 1: CROSS AND FIX IT or WAIT FOR PARTNER FIX",
                "rows": [
                  {
                    "when": [
                      "if no TIP 1"
                    ],
                    "label": "CROSS AND FIX IT",
                    "cards": [
                      {
                        "id": "c-mw0eq8bt-2vuzy",
                        "kind": "path",
                        "lineId": "line-mw0eq8bt-go9gl6",
                        "park": false
                      },
                      {
                        "id": "c-lnc-right-up",
                        "kind": "firstOf",
                        "label": "RIGHT CELL up?",
                        "rows": [
                          {
                            "when": [
                              "RightCellUp"
                            ],
                            "cards": [
                              {
                                "id": "c-mw0eygqv-43e96",
                                "kind": "action",
                                "name": "LaunchAll"
                              },
                              {
                                "id": "c-lnc-fixtip-sf",
                                "kind": "path",
                                "lineId": "line-lnc-fixtip-to-scoring-flower",
                                "park": false
                              },
                              {
                                "id": "c-lnc-fixtip-pick",
                                "kind": "action",
                                "name": "PickFlower",
                                "timeoutS": 8
                              },
                              {
                                "id": "c-lnc-fixtip-left",
                                "kind": "path",
                                "lineId": "line-mw0c4s2t-m8fs6x",
                                "park": false
                              },
                              {
                                "id": "c-lnc-fix-left-up",
                                "kind": "firstOf",
                                "label": "LEFT CELL up?",
                                "rows": [
                                  {
                                    "when": [
                                      "CellUp"
                                    ],
                                    "cards": [
                                      {
                                        "id": "c-lnc-fix-launch-left",
                                        "kind": "action",
                                        "name": "LaunchAll"
                                      },
                                      {
                                        "id": "c-lnc-fix-park-shot",
                                        "kind": "path",
                                        "lineId": "line-lnc-park-1",
                                        "park": true
                                      }
                                    ]
                                  },
                                  {
                                    "afterMs": 23000,
                                    "matchClock": true,
                                    "cards": [
                                      {
                                        "id": "c-lnc-fix-park-timeout",
                                        "kind": "path",
                                        "lineId": "line-lnc-park-2",
                                        "park": true
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "afterMs": 750,
                            "label": "TIP came after all",
                            "cards": [
                              {
                                "id": "c-mwbksy73-u5fhh",
                                "kind": "path",
                                "lineId": "line-mwbksy73-ypsvit",
                                "park": false
                              },
                              {
                                "id": "c-mwdn0a03-lnv2c-late",
                                "kind": "firstOf",
                                "label": "LEFT CELL up?",
                                "rows": [
                                  {
                                    "when": [
                                      "CellUp"
                                    ],
                                    "cards": [
                                      {
                                        "id": "c-mw0c4s2t-8epji-late",
                                        "kind": "action",
                                        "name": "LaunchAll"
                                      },
                                      {
                                        "id": "c-mw0c4s2t-jqsjs-late",
                                        "kind": "path",
                                        "lineId": "line-mw0c4s2t-ne8h5h",
                                        "park": false
                                      },
                                      {
                                        "id": "c-mw0c4s2t-sfdhk-late",
                                        "kind": "action",
                                        "name": "PickFlower",
                                        "timeoutS": 8
                                      },
                                      {
                                        "id": "c-mw0c4s2t-lhsjw-late",
                                        "kind": "path",
                                        "lineId": "line-mw0c4s2t-m8fs6x",
                                        "park": false
                                      },
                                      {
                                        "id": "c-mwdn0a03-lnv3c-late",
                                        "kind": "firstOf",
                                        "label": "LEFT CELL back up?",
                                        "rows": [
                                          {
                                            "when": [
                                              "CellUp"
                                            ],
                                            "cards": [
                                              {
                                                "id": "c-mw0c4s2u-axth1-late",
                                                "kind": "action",
                                                "name": "LaunchAll"
                                              },
                                              {
                                                "id": "c-mw0c4s2u-u2yl0-late",
                                                "kind": "path",
                                                "lineId": "line-lnc-park-3",
                                                "park": true
                                              }
                                            ]
                                          },
                                          {
                                            "afterMs": 23000,
                                            "matchClock": true,
                                            "cards": [
                                              {
                                                "id": "c-mwdn0a03-lnp3c-late",
                                                "kind": "path",
                                                "lineId": "line-lnc-park-4",
                                                "park": true
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "afterMs": 23000,
                                    "matchClock": true,
                                    "cards": [
                                      {
                                        "id": "c-mwdn0a03-lnp2c-late",
                                        "kind": "path",
                                        "lineId": "line-lnc-park-5",
                                        "park": true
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
                  },
                  {
                    "afterMs": 0,
                    "label": "WAIT FOR PARTNER FIX",
                    "cards": [
                      {
                        "id": "lnw-cell",
                        "kind": "firstOf",
                        "label": "LEFT CELL up? (TIP 1 came late: the same cycle from here, no NECTAR hold)",
                        "rows": [
                          {
                            "when": [
                              "CellUp"
                            ],
                            "cards": [
                              {
                                "id": "lnw-preloads",
                                "kind": "action",
                                "name": "LaunchAllAimed"
                              },
                              {
                                "id": "lnw-turn-flower",
                                "kind": "path",
                                "lineId": "lnc-observe-to-flower",
                                "park": false
                              },
                              {
                                "id": "lnw-pick",
                                "kind": "action",
                                "name": "PickFlower",
                                "timeoutS": 8
                              },
                              {
                                "id": "lnw-turn-shot",
                                "kind": "path",
                                "lineId": "lnc-flower-shot",
                                "park": false
                              },
                              {
                                "id": "lnw-final-cell",
                                "kind": "firstOf",
                                "label": "LEFT still up by 23 s? (the SCORING FLOWER's four)",
                                "rows": [
                                  {
                                    "when": [
                                      "CellUp"
                                    ],
                                    "cards": [
                                      {
                                        "id": "lnw-flower-aimed",
                                        "kind": "action",
                                        "name": "LaunchAllAimed"
                                      },
                                      {
                                        "id": "lnw-park-shot",
                                        "kind": "path",
                                        "lineId": "lnc-observe-park",
                                        "park": true
                                      }
                                    ]
                                  },
                                  {
                                    "afterMs": 23000,
                                    "matchClock": true,
                                    "cards": [
                                      {
                                        "id": "lnw-park-timeout",
                                        "kind": "path",
                                        "lineId": "lnc-observe-park",
                                        "park": true
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "afterMs": 23000,
                            "matchClock": true,
                            "cards": [
                              {
                                "id": "lnw-park-none",
                                "kind": "path",
                                "lineId": "lnc-observe-park",
                                "park": true
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                "choice": "if no TIP 1"
              }
            ]
          }
        ],
        "alongside": "SpinUp"
      }
    ],
    "startAt": "LEFT_START",
    "linkPaths": [
      "link-1",
      "link-2",
      "link-3",
      "link-4",
      "link-5",
      "link-6",
      "link-7",
      "link-8",
      "link-9",
      "link-10",
      "link-11",
      "link-12",
      "link-13",
      "link-14"
    ],
    "parkFrom": {
      "c-mw0c4s2s-oo8yq": "lnc-observe-park",
      "c-mw0c4s2t-jqsjs": "line-mw0c4s32-ave4gg",
      "c-mw0eq8bt-2vuzy": "line-mw0rkae5-kh7tv8",
      "c-mwbksy73-u5fhh": "line-mw0c4s32-8noomj",
      "c-mw0c4s2t-jqsjs-late": "line-mw0c4s32-ave4gg",
      "c-mw0c4s2t-jqsjs-keep": "line-mw0c4s32-ave4gg",
      "c-mw0c4s2t-lhsjw-late": "line-mw0c4s32-8noomj",
      "c-lnc-fixtip-sf": "line-mw0c4s32-ave4gg",
      "c-lnc-fixtip-left": "line-mw0c4s32-8noomj",
      "c-mw0c4s2t-lhsjw-keep": "line-mw0c4s32-8noomj",
      "lnc-turn-flower": "line-mw0c4s32-ave4gg",
      "lnc-turn-shot": "lnc-observe-park",
      "lnc-observe-receive": "lnc-shot-park",
      "lnw-turn-catch": "lnc-shot-park",
      "lnw-turn-flower": "line-mw0c4s32-ave4gg",
      "lnw-turn-shot": "lnc-observe-park",
      "lnc-n1-turn": "lnc-shot-park",
      "lnc-n1-back": "lnc-observe-park",
      "lnc-n2a-turn": "lnc-shot-park",
      "lnc-n2b-turn": "lnc-shot-park",
      "lnc-n2a-turn-w": "lnc-shot-park"
    },
    "teamSpots": [
      "LEFT_AUTO_HIVE",
      "LEFT_PARK",
      "LEFT_START",
      "NECTAR_LEFT_CATCH",
      "RIGHT_AUTO_FIX_TIP",
      "SCORING_FLOWER_STAGING"
    ],
    "exportName": "L-NoCross"
  }
}