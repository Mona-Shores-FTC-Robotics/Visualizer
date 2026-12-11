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
      "name": "LEFT_START straight off the wall",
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
      "name": "turn in place to L_DRAG_STAGE, intake toward the human player",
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
      "id": "l-turn",
      "color": "#59a14f",
      "name": "turn in place at L_DRAG_STAGE onto the drive's direction under the HIVE",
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
        "endDeg": 281.3
      }
    },
    {
      "kind": "atomic",
      "id": "ls-down",
      "endPoint": {
        "x": 58.0,
        "y": 10.5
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
          "x": 61,
          "y": 70
        },
        {
          "x": 58,
          "y": 30
        }
      ],
      "heading": {
        "type": "tangential",
        "reverse": false
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_DRAG_STAGE under the HIVE, intake first, to L_SCOOP_WALL (just short of the audience wall: TIP 1's spill)"
    },
    {
      "kind": "atomic",
      "id": "ls-back",
      "endPoint": {
        "x": 58.0,
        "y": 17.0
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 270
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_WALL backs off the wall to L_SCOOP_BACK"
    },
    {
      "kind": "atomic",
      "id": "ls-turn90",
      "endPoint": {
        "x": 57.8,
        "y": 17.0
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 180
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_BACK: turn in place to L_SCOOP_TURNED, intake along the audience wall"
    },
    {
      "kind": "atomic",
      "id": "ls-sweep",
      "endPoint": {
        "x": 39.0,
        "y": 12.0
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 180
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_TURNED down-left along the audience wall, intake first, to L_SCOOP_SWEEP_END"
    },
    {
      "kind": "atomic",
      "id": "ls-to-look",
      "endPoint": {
        "x": 51.0,
        "y": 23.5
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 83.0
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_SWEEP_END up-right to L_SCOOP_LOOK on the third tile, facing the CELL (is RIGHT up?)"
    },
    {
      "kind": "atomic",
      "id": "ls-turn-catch",
      "endPoint": {
        "x": 51.0,
        "y": 23.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 83.0,
        "endDeg": 119.8
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_LOOK: turn in place to L_SCOOP_CATCH, intake to the human player"
    },
    {
      "kind": "atomic",
      "id": "ls-park-in-catch",
      "endPoint": {
        "x": 60.5,
        "y": 38.0
      },
      "controlPoints": [
        {
          "x": 59,
          "y": 27
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 119.8,
        "endDeg": 90
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_CATCH into the corridor under the HIVE (L_SCOOP_UNDER)"
    },
    {
      "kind": "atomic",
      "id": "ls-park-up",
      "endPoint": {
        "x": 60.5,
        "y": 112.0
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_UNDER straight up under the HIVE to L_SCOOP_TOP"
    },
    {
      "kind": "atomic",
      "id": "ls-park",
      "endPoint": {
        "x": 14.5,
        "y": 120
      },
      "controlPoints": [
        {
          "x": 59.5,
          "y": 121
        },
        {
          "x": 38,
          "y": 122.5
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
                "startDeg": 90,
                "endDeg": 90
              }
            },
            {
              "startProgress": 0.3,
              "endProgress": 0.7,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.7,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 180,
                "endDeg": 180
              }
            }
          ]
        }
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_TOP to LEFT_PARK, intake to the alliance wall"
    },
    {
      "id": "link-look",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 51.0,
        "y": 23.5
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 83.0
      }
    },
    {
      "kind": "atomic",
      "id": "ls-park-in-off",
      "endPoint": {
        "x": 60.5,
        "y": 38.0
      },
      "controlPoints": [
        {
          "x": 59,
          "y": 27
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 83.0,
        "endDeg": 90
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "L_SCOOP_LOOK into the corridor under the HIVE (L_SCOOP_UNDER; RIGHT never came up)"
    },
    {
      "id": "link-stage",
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
      "lineId": "l-turn"
    },
    {
      "kind": "path",
      "lineId": "ls-down"
    },
    {
      "kind": "path",
      "lineId": "ls-back"
    },
    {
      "kind": "path",
      "lineId": "ls-turn90"
    },
    {
      "kind": "path",
      "lineId": "ls-sweep"
    },
    {
      "kind": "path",
      "lineId": "ls-to-look"
    },
    {
      "kind": "path",
      "lineId": "ls-turn-catch"
    },
    {
      "kind": "path",
      "lineId": "ls-park-in-catch"
    },
    {
      "kind": "path",
      "lineId": "ls-park-up"
    },
    {
      "kind": "path",
      "lineId": "ls-park"
    },
    {
      "kind": "path",
      "lineId": "link-look"
    },
    {
      "kind": "path",
      "lineId": "ls-park-in-off"
    },
    {
      "kind": "path",
      "lineId": "link-stage"
    },
    {
      "kind": "path",
      "lineId": "l-rescue"
    },
    {
      "kind": "path",
      "lineId": "l-rescue-park"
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
        "CallNectar": 0.1,
        "CatchNectar": 2.0
      }
    },
    "points": {
      "LEFT_START": [
        62.3,
        133.8,
        270
      ],
      "L_DRAG_STAGE_OFF_WALL": [
        58.5,
        129.7,
        270
      ],
      "L_DRAG_STAGE": [
        58.5,
        129.5,
        222
      ],
      "RIGHT_AUTO_FIX_TIP": [
        55.3,
        25.7,
        90
      ],
      "LEFT_PARK": [
        14.5,
        120,
        0
      ],
      "L_SCOOP_WALL": [
        58.0,
        10.5,
        270
      ],
      "L_SCOOP_BACK": [
        58.0,
        17.0,
        270
      ],
      "L_SCOOP_SWEEP_END": [
        39.0,
        12.0,
        180
      ],
      "L_SCOOP_LOOK": [
        51.0,
        23.5,
        83.0
      ],
      "L_SCOOP_CATCH": [
        51.0,
        23.3,
        119.8
      ],
      "L_SCOOP_TURNED": [
        57.8,
        17.0,
        180
      ],
      "L_SCOOP_UNDER": [
        60.5,
        38,
        90
      ],
      "L_SCOOP_TOP": [
        60.5,
        112,
        90
      ]
    },
    "pathEnds": {
      "l-stage": "L_DRAG_STAGE_OFF_WALL",
      "l-stage-turn": "L_DRAG_STAGE",
      "l-turn": "L_DRAG_STAGE",
      "l-rescue": "RIGHT_AUTO_FIX_TIP",
      "l-rescue-park": "LEFT_PARK",
      "ls-down": "L_SCOOP_WALL",
      "ls-back": "L_SCOOP_BACK",
      "ls-turn90": "L_SCOOP_TURNED",
      "ls-sweep": "L_SCOOP_SWEEP_END",
      "ls-to-look": "L_SCOOP_LOOK",
      "ls-turn-catch": "L_SCOOP_CATCH",
      "ls-park-in-catch": "L_SCOOP_UNDER",
      "ls-park-in-off": "L_SCOOP_UNDER",
      "ls-park-up": "L_SCOOP_TOP",
      "ls-park": "LEFT_PARK"
    },
    "cards": [
      {
        "id": "ls-SpinUp-33",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "ls-l-stage-34",
        "kind": "path",
        "lineId": "l-stage",
        "park": false
      },
      {
        "id": "ls-w-35",
        "kind": "firstOf",
        "label": "off the wall before the turn",
        "rows": [
          {
            "afterMs": 1000,
            "cards": []
          }
        ]
      },
      {
        "id": "ls-l-stage-turn-36",
        "kind": "path",
        "lineId": "l-stage-turn",
        "park": false
      },
      {
        "id": "ls-w-37",
        "kind": "firstOf",
        "label": "LEFT up before 10 s (TIP 1 seen from LEFT_START), otherwise cross under the HIVE, fire at RIGHT, and park",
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
                "id": "ls-CallNectar-27",
                "kind": "action",
                "name": "CallNectar"
              },
              {
                "id": "ls-LaunchAllAimed-28",
                "kind": "action",
                "name": "LaunchAllAimed"
              },
              {
                "id": "ls-w-31",
                "kind": "firstOf",
                "label": "NECTAR 1 in? (rolled from the volley; until 14 s, when the partner drives into the SCORING FLOWER)",
                "rows": [
                  {
                    "when": [
                      "NectarIn"
                    ],
                    "cards": [
                      {
                        "id": "ls-w-30",
                        "kind": "firstOf",
                        "label": "LEFT still up? (fire NECTAR 1 at LEFT)",
                        "rows": [
                          {
                            "when": [
                              "CellLastSeenUp"
                            ],
                            "cards": [
                              {
                                "id": "ls-LaunchOneAimed-29",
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
                    "afterMs": 14000,
                    "cards": [],
                    "matchClock": true
                  }
                ]
              },
              {
                "id": "ls-l-turn-32",
                "kind": "path",
                "lineId": "l-turn",
                "park": false
              },
              {
                "id": "ls-ls-down-1",
                "kind": "path",
                "lineId": "ls-down",
                "park": false
              },
              {
                "id": "ls-ls-back-2",
                "kind": "path",
                "lineId": "ls-back",
                "park": false
              },
              {
                "id": "ls-ls-turn90-3",
                "kind": "path",
                "lineId": "ls-turn90",
                "park": false
              },
              {
                "id": "ls-ls-sweep-4",
                "kind": "path",
                "lineId": "ls-sweep",
                "park": false
              },
              {
                "id": "ls-ls-to-look-7",
                "kind": "path",
                "lineId": "ls-to-look",
                "park": false
              },
              {
                "id": "ls-w-26",
                "kind": "firstOf",
                "label": "RIGHT up before 23 s? (TIP 2 in: the scoop and NECTAR 2 at RIGHT)",
                "rows": [
                  {
                    "when": [
                      "CellUp"
                    ],
                    "cards": [
                      {
                        "id": "ls-CallNectar-8",
                        "kind": "action",
                        "name": "CallNectar"
                      },
                      {
                        "id": "ls-ls-turn-catch-9",
                        "kind": "path",
                        "lineId": "ls-turn-catch",
                        "park": false
                      },
                      {
                        "id": "ls-LaunchAllAimed-10",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "ls-w-22",
                        "kind": "firstOf",
                        "label": "Hold for NECTAR 2 (TIP 2 earned it), intake on: until it is in, or 25 s",
                        "rows": [
                          {
                            "when": [
                              "NectarIn"
                            ],
                            "cards": [
                              {
                                "id": "ls-w-18",
                                "kind": "firstOf",
                                "label": "RIGHT still up? (fire NECTAR 2 at RIGHT)",
                                "rows": [
                                  {
                                    "when": [
                                      "CellLastSeenUp"
                                    ],
                                    "cards": [
                                      {
                                        "id": "ls-LaunchOneAimed-11",
                                        "kind": "action",
                                        "name": "LaunchOneAimed"
                                      },
                                      {
                                        "id": "ls-ls-park-in-catch-12",
                                        "kind": "path",
                                        "lineId": "ls-park-in-catch",
                                        "park": false,
                                        "through": true
                                      },
                                      {
                                        "id": "ls-ls-park-up-13",
                                        "kind": "path",
                                        "lineId": "ls-park-up",
                                        "park": false,
                                        "through": true
                                      },
                                      {
                                        "id": "ls-ls-park-14",
                                        "kind": "path",
                                        "lineId": "ls-park",
                                        "park": true
                                      }
                                    ]
                                  },
                                  {
                                    "afterMs": 150,
                                    "cards": [
                                      {
                                        "id": "ls-ls-park-in-catch-15",
                                        "kind": "path",
                                        "lineId": "ls-park-in-catch",
                                        "park": false,
                                        "through": true
                                      },
                                      {
                                        "id": "ls-ls-park-up-16",
                                        "kind": "path",
                                        "lineId": "ls-park-up",
                                        "park": false,
                                        "through": true
                                      },
                                      {
                                        "id": "ls-ls-park-17",
                                        "kind": "path",
                                        "lineId": "ls-park",
                                        "park": true
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "afterMs": 25000,
                            "cards": [
                              {
                                "id": "ls-ls-park-in-catch-19",
                                "kind": "path",
                                "lineId": "ls-park-in-catch",
                                "park": false,
                                "through": true
                              },
                              {
                                "id": "ls-ls-park-up-20",
                                "kind": "path",
                                "lineId": "ls-park-up",
                                "park": false,
                                "through": true
                              },
                              {
                                "id": "ls-ls-park-21",
                                "kind": "path",
                                "lineId": "ls-park",
                                "park": true
                              }
                            ],
                            "matchClock": true
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "afterMs": 23000,
                    "cards": [
                      {
                        "id": "ls-ls-park-in-off-23",
                        "kind": "path",
                        "lineId": "ls-park-in-off",
                        "park": false,
                        "through": true
                      },
                      {
                        "id": "ls-ls-park-up-24",
                        "kind": "path",
                        "lineId": "ls-park-up",
                        "park": false,
                        "through": true
                      },
                      {
                        "id": "ls-ls-park-25",
                        "kind": "path",
                        "lineId": "ls-park",
                        "park": true
                      }
                    ],
                    "matchClock": true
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
      "link-look",
      "link-stage"
    ],
    "teamSpots": [
      "LEFT_START",
      "RIGHT_AUTO_FIX_TIP",
      "LEFT_PARK"
    ],
    "exportName": "L-DragatronsScoop"
  }
}