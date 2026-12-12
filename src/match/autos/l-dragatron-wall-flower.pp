{
  "version": "2.0.0",
  "timestamp": "2026-12-10T20:11:34.593Z",
  "startPoint": {
    "x": 62.3,
    "y": 133.8,
    "locked": false,
    "headingDeg": 270
  },
  "lines": [
    {
      "id": "l-stage",
      "color": "#59a14f",
      "name": "LEFT_START straight off the wall, still facing the HIVE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 58.5,
        "y": 129.7
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "l-stage-turn",
      "color": "#59a14f",
      "name": "TIP 1 seen: turn in place to L_DRAG_STAGE, intake toward the human player",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 58.5,
        "y": 129.5
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 222
      }
    },
    {
      "id": "l-rescue",
      "color": "#4e79a7",
      "name": "under the HIVE to RIGHT_AUTO_FIX_TIP",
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
          "x": 59,
          "y": 101.6
        },
        {
          "x": 65,
          "y": 72
        },
        {
          "x": 58.5,
          "y": 38
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.79,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 270
              }
            },
            {
              "startProgress": 0.79,
              "endProgress": 0.885,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 270,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.885,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            }
          ]
        }
      }
    },
    {
      "id": "l-rescue-park",
      "color": "#4e79a7",
      "name": "rescue park to LEFT_AUTO_PARK",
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
          "x": 58.5,
          "y": 50
        },
        {
          "x": 64.5,
          "y": 80
        },
        {
          "x": 63.5,
          "y": 105
        },
        {
          "x": 62,
          "y": 124
        },
        {
          "x": 40,
          "y": 124
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.62,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 90
              }
            },
            {
              "startProgress": 0.62,
              "endProgress": 0.86,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.86,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 180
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
        "x": 58.5,
        "y": 129.5
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 222
      }
    },
    {
      "id": "l-turn",
      "color": "#59a14f",
      "name": "turn in place at L_DRAG_STAGE onto the drive under the HIVE (its starting direction)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 58.7,
        "y": 129.5
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 222,
        "endDeg": 305.2
      }
    },
    {
      "id": "l-wf",
      "color": "#59a14f",
      "name": "L_DRAG_STAGE under the HIVE to WALL_FLOWER_STAGING",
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
      "controlPoints": [
        {
          "x": 64,
          "y": 122
        },
        {
          "x": 62,
          "y": 100
        },
        {
          "x": 61.3,
          "y": 68.7
        },
        {
          "x": 64,
          "y": 8.3
        },
        {
          "x": 49.0492535313536,
          "y": 30.02535647531684
        },
        {
          "x": 36.423784263383844,
          "y": 47.30851653618461
        }
      ],
      "heading": {
        "type": "tangential",
        "reverse": false
      }
    },
    {
      "kind": "atomic",
      "id": "line-mxhz2onn-vclz7p",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 0
      },
      "color": "#edc948",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "WALL_FLOWER_STAGING park"
    },
    {
      "id": "link-2",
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
        "degrees": -179.53336064776468
      }
    },
    {
      "id": "l-wf-exit",
      "color": "#59a14f",
      "name": "WALL_FLOWER_STAGING to L_DRAG_RIGHT, facing RIGHT for the check",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 53.0,
        "y": 21.0
      },
      "controlPoints": [
        {
          "x": 36,
          "y": 30
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 86.6
      }
    },
    {
      "kind": "atomic",
      "id": "line-mxhz2onn-0e2swo",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [
        {
          "x": 61.0,
          "y": 31.0
        },
        {
          "x": 61.6,
          "y": 55.0
        },
        {
          "x": 61.6,
          "y": 75.0
        },
        {
          "x": 62.0,
          "y": 100.0
        },
        {
          "x": 62.0,
          "y": 118.0
        },
        {
          "x": 50.0,
          "y": 122.0
        },
        {
          "x": 30.0,
          "y": 120.0
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.12,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 86.6,
                "endDeg": 90.0
              }
            },
            {
              "startProgress": 0.12,
              "endProgress": 0.7,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90.0,
                "endDeg": 90.0
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 0.92,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.92,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 180
              }
            }
          ]
        }
      },
      "color": "#f28e2b",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_DRAG_RIGHT park (RIGHT never came up): under the HIVE straight to LEFT_PARK"
    },
    {
      "id": "link-3",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 53.0,
        "y": 21.0
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 86.6
      }
    },
    {
      "id": "l-turn-catch",
      "color": "#b07aa1",
      "name": "RIGHT up: turn in place to L_DRAG_CATCH, intake at the human player's release",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 53.0,
        "y": 20.8
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 86.6,
        "endDeg": 120.2
      }
    },
    {
      "kind": "atomic",
      "id": "l-right-park",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [
        {
          "x": 61.0,
          "y": 31.0
        },
        {
          "x": 61.6,
          "y": 55.0
        },
        {
          "x": 61.6,
          "y": 75.0
        },
        {
          "x": 62.0,
          "y": 100.0
        },
        {
          "x": 62.0,
          "y": 118.0
        },
        {
          "x": 50.0,
          "y": 122.0
        },
        {
          "x": 30.0,
          "y": 120.0
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.12,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 120.2,
                "endDeg": 90.0
              }
            },
            {
              "startProgress": 0.12,
              "endProgress": 0.7,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90.0,
                "endDeg": 90.0
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 0.92,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.92,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 180
              }
            }
          ]
        }
      },
      "color": "#edc948",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_DRAG_CATCH under the HIVE straight to LEFT_PARK"
    },
    {
      "id": "link-4",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 58.5,
        "y": 129.5
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 222
      }
    },
    {
      "id": "l-stage-park",
      "color": "#59a14f",
      "name": "L_DRAG_STAGE to LEFT_PARK, south of the SCORING FLOWER, nose first",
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
          "x": 52,
          "y": 118
        },
        {
          "x": 30,
          "y": 116
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.25,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 222,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.25,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 180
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
      "lineId": "l-stage"
    },
    {
      "kind": "path",
      "lineId": "l-stage-turn"
    },
    {
      "kind": "path",
      "lineId": "l-rescue"
    },
    {
      "kind": "path",
      "lineId": "l-rescue-park"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "l-turn"
    },
    {
      "kind": "path",
      "lineId": "l-wf"
    },
    {
      "kind": "path",
      "lineId": "line-mxhz2onn-vclz7p"
    },
    {
      "kind": "path",
      "lineId": "link-2"
    },
    {
      "kind": "path",
      "lineId": "l-wf-exit"
    },
    {
      "kind": "path",
      "lineId": "line-mxhz2onn-0e2swo"
    },
    {
      "kind": "path",
      "lineId": "link-3"
    },
    {
      "kind": "path",
      "lineId": "l-turn-catch"
    },
    {
      "kind": "path",
      "lineId": "l-right-park"
    },
    {
      "kind": "path",
      "lineId": "link-4"
    },
    {
      "kind": "path",
      "lineId": "l-stage-park"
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
        "LaunchOne",
        "SpinUp",
        "PickFlower",
        "GardenGather",
        "CallNectar",
        "CatchNectar",
        "LaunchOneAimed"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "CellUp",
        "Tip",
        "CameraBlind",
        "Always",
        "NectarIn",
        "CellLastSeenUp"
      ],
      "events": [
        "Tip"
      ],
      "typicalS": {
        "LaunchAll": 4.5,
        "LaunchAllAimed": 4.5,
        "LaunchOne": 0.5,
        "SpinUp": 0.1,
        "PickFlower": 4,
        "GardenGather": 5,
        "LaunchOneAimed": 1.2,
        "CatchNectar": 0.6,
        "CallNectar": 0.1
      }
    },
    "points": {
      "LEFT_START": [
        62.3,
        133.8,
        270
      ],
      "RIGHT_AUTO_FIX_TIP": [
        55.3,
        25.7,
        90
      ],
      "WALL_FLOWER_STAGING": [
        23.1,
        47.2,
        180
      ],
      "LEFT_PARK": [
        14.5,
        120,
        0
      ],
      "L_DRAG_STAGE": [
        58.5,
        129.5,
        222
      ],
      "L_DRAG_STAGE_OFF_WALL": [
        58.5,
        129.7,
        270
      ],
      "L_DRAG_RIGHT": [
        53.0,
        21.0,
        86.6
      ],
      "L_DRAG_CATCH": [
        53.0,
        20.8,
        120.2
      ]
    },
    "pathEnds": {
      "l-rescue": "RIGHT_AUTO_FIX_TIP",
      "l-rescue-park": "LEFT_PARK",
      "l-wf": "WALL_FLOWER_STAGING",
      "l-wf-exit": "L_DRAG_RIGHT",
      "line-mxhz2onn-vclz7p": "LEFT_PARK",
      "line-mxhz2onn-0e2swo": "LEFT_PARK",
      "l-stage": "L_DRAG_STAGE_OFF_WALL",
      "l-stage-park": "LEFT_PARK",
      "l-stage-turn": "L_DRAG_STAGE",
      "l-right-park": "LEFT_PARK",
      "l-turn-catch": "L_DRAG_CATCH"
    },
    "cards": [
      {
        "id": "L-spin",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "card-l-stage",
        "kind": "path",
        "lineId": "l-stage",
        "park": false
      },
      {
        "id": "L-wait-left",
        "kind": "firstOf",
        "label": "LEFT up before 10 s (TIP 1, seen facing the HIVE), otherwise cross under the HIVE, fire at RIGHT, and park",
        "rows": [
          {
            "afterMs": 10000,
            "matchClock": true,
            "cards": [
              {
                "id": "card-l-rescue",
                "kind": "path",
                "lineId": "l-rescue",
                "park": false
              },
              {
                "id": "L-launch-rescue",
                "kind": "action",
                "name": "LaunchAll",
                "timeoutS": 1
              },
              {
                "id": "L-hold-rescue",
                "kind": "firstOf",
                "label": "R has left the SCORING FLOWER: park at 20 s",
                "rows": [
                  {
                    "afterMs": 20000,
                    "matchClock": true,
                    "cards": []
                  }
                ]
              },
              {
                "id": "card-l-rescue-park",
                "kind": "path",
                "lineId": "l-rescue-park",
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
                "id": "L-call",
                "kind": "action",
                "name": "CallNectar"
              },
              {
                "id": "card-l-stage-turn",
                "kind": "path",
                "lineId": "l-stage-turn",
                "park": false
              },
              {
                "id": "L-launch-preloads",
                "kind": "action",
                "name": "LaunchAllAimed"
              },
              {
                "id": "L-catch",
                "kind": "firstOf",
                "label": "NECTAR in? (rolled as TIP 1 comes, at most 2 s)",
                "alongside": "CatchNectar",
                "rows": [
                  {
                    "when": [
                      "NectarIn"
                    ],
                    "cards": [
                      {
                        "id": "L-nectar-cell",
                        "kind": "firstOf",
                        "label": "LEFT still up? (fire the NECTAR at LEFT)",
                        "rows": [
                          {
                            "when": [
                              "CellLastSeenUp"
                            ],
                            "cards": [
                              {
                                "id": "L-nectar-shot",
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
                ]
              },
              {
                "id": "card-l-turn",
                "kind": "path",
                "lineId": "l-turn",
                "park": false
              },
              {
                "id": "card-l-wf",
                "kind": "path",
                "lineId": "l-wf",
                "park": false
              },
              {
                "id": "L-wflower",
                "kind": "action",
                "name": "PickFlower",
                "timeoutS": 4.5
              },
              {
                "id": "L-call-2",
                "kind": "action",
                "name": "CallNectar"
              },
              {
                "id": "card-l-wf-exit",
                "kind": "path",
                "lineId": "l-wf-exit",
                "park": false
              },
              {
                "id": "L-wait-right",
                "kind": "firstOf",
                "label": "RIGHT up before 23 s (NECTAR 2 already called and rolling), otherwise park, then fire at LEFT from the park if it is up",
                "rows": [
                  {
                    "afterMs": 23000,
                    "matchClock": true,
                    "cards": [
                      {
                        "id": "card-l-under-hive-park-timeout",
                        "kind": "path",
                        "lineId": "line-mxhz2onn-0e2swo",
                        "park": true
                      },
                      {
                        "id": "L-park-shot-check",
                        "kind": "firstOf",
                        "label": "LEFT up before 27.5 s, otherwise stay parked",
                        "rows": [
                          {
                            "afterMs": 27500,
                            "matchClock": true,
                            "cards": []
                          },
                          {
                            "when": [
                              "LeftCellUp"
                            ],
                            "cards": [
                              {
                                "id": "L-park-shot",
                                "kind": "action",
                                "name": "LaunchAllAimed",
                                "timeoutS": 4
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "when": [
                      "RightCellUp"
                    ],
                    "cards": [
                      {
                        "id": "c-l-turn-catch",
                        "kind": "path",
                        "lineId": "l-turn-catch",
                        "park": false
                      },
                      {
                        "id": "L-launch-right",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "L-catch-2",
                        "kind": "firstOf",
                        "label": "Hold for NECTAR 2, intake on: until it is in, or 24 s",
                        "alongside": "CatchNectar",
                        "rows": [
                          {
                            "when": [
                              "NectarIn"
                            ],
                            "cards": [
                              {
                                "id": "L-nectar2-cell",
                                "kind": "firstOf",
                                "label": "RIGHT still up before 24.5 s? (fire NECTAR 2 at RIGHT; later, keep it and park)",
                                "rows": [
                                  {
                                    "afterMs": 24500,
                                    "matchClock": true,
                                    "cards": []
                                  },
                                  {
                                    "when": [
                                      "CellLastSeenUp"
                                    ],
                                    "cards": [
                                      {
                                        "id": "L-nectar2-shot",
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
                            "afterMs": 24000,
                            "matchClock": true,
                            "cards": []
                          }
                        ]
                      },
                      {
                        "id": "c-mxhz2onl-q058x",
                        "kind": "path",
                        "lineId": "l-right-park",
                        "park": true
                      },
                      {
                        "id": "L-park-shot-check-right",
                        "kind": "firstOf",
                        "label": "LEFT up before 27.5 s, otherwise stay parked",
                        "rows": [
                          {
                            "afterMs": 27500,
                            "matchClock": true,
                            "cards": []
                          },
                          {
                            "when": [
                              "LeftCellUp"
                            ],
                            "cards": [
                              {
                                "id": "L-park-shot-right",
                                "kind": "action",
                                "name": "LaunchAllAimed",
                                "timeoutS": 4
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
    "startAt": "LEFT_START",
    "linkPaths": [
      "link-1",
      "link-2",
      "link-3",
      "link-4"
    ],
    "parkFrom": {
      "card-l-rescue": "l-rescue-park",
      "card-l-wf": "line-mxhz2onn-vclz7p",
      "card-l-wf-exit": "line-mxhz2onn-0e2swo",
      "card-l-stage": "l-stage-park",
      "card-l-stage-turn": "l-stage-park",
      "c-l-turn-catch": "l-right-park"
    },
    "teamSpots": [
      "LEFT_PARK",
      "LEFT_START",
      "RIGHT_AUTO_FIX_TIP"
    ],
    "exportName": "L-DragatronWallFlower"
  }
}