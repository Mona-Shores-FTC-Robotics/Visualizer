{
  "version": "2.0.0",
  "timestamp": "2026-12-10T00:00:00.000Z",
  "startPoint": {
    "x": 55.6,
    "y": 7.7,
    "locked": false,
    "headingDeg": 90
  },
  "lines": [
    {
      "id": "l-garden",
      "color": "#4e79a7",
      "name": "RIGHT_START to SOLO_GARDEN_WALL (the GARDEN)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 7.0,
        "y": 20.5
      },
      "controlPoints": [
        {
          "x": 40,
          "y": 24
        },
        {
          "x": 20,
          "y": 24
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 270
      }
    },
    {
      "id": "l-up",
      "color": "#4e79a7",
      "name": "GARDEN up the outer lane to LEFT_AUTO_OFFSET",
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
          "x": 18,
          "y": 20
        },
        {
          "x": 30,
          "y": 34
        },
        {
          "x": 32,
          "y": 70
        },
        {
          "x": 30,
          "y": 100
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 298.7
      }
    },
    {
      "id": "l-corner-in",
      "color": "#4e79a7",
      "name": "to DRAG_CORNER_IN: along the scoring-table wall, facing the alliance wall, for the corner gather",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 20.0,
        "y": 133.0
      },
      "controlPoints": [
        {
          "x": 36,
          "y": 133
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.55,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 298.7,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.55,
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
      "id": "l-sflower",
      "color": "#4e79a7",
      "name": "from the corner gather, straight back and turned into the SCORING FLOWER, one drive",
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
          "x": 36,
          "y": 127
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.45,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 180
              }
            },
            {
              "startProgress": 0.45,
              "endProgress": 1,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 180,
                "endDeg": 90
              }
            }
          ]
        }
      }
    },
    {
      "id": "l-zone-park",
      "color": "#4e79a7",
      "name": "SCORING_FLOWER_STAGING to DRAG_ZONE_PARK, intake first, over the dropped NECTAR",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 13.0,
        "y": 93.0
      },
      "controlPoints": [
        {
          "x": 40,
          "y": 100
        },
        {
          "x": 30,
          "y": 93
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.6,
              "interpolationType": "linear",
              "parameters": {
                "startDeg": 90,
                "endDeg": 180
              }
            },
            {
              "startProgress": 0.6,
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
      "id": "l-fix-down",
      "color": "#4e79a7",
      "name": "LEFT_AUTO_OFFSET back down the outer lane, reversed, to DRAG_FIX_SHOT (TIP 1 missed)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 26.0,
        "y": 27.5
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 100
        },
        {
          "x": 30,
          "y": 70
        },
        {
          "x": 27,
          "y": 45
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
        "endDeg": 90
      }
    },
    {
      "id": "l-fix-wf",
      "color": "#4e79a7",
      "name": "DRAG_FIX_SHOT to WALL_FLOWER_STAGING",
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
          "x": 24,
          "y": 38
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 180
      }
    },
    {
      "id": "l-wf-up",
      "color": "#4e79a7",
      "name": "WALL_FLOWER_STAGING up the outer lane to LEFT_AUTO_OFFSET, to look at LEFT",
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
          "x": 31,
          "y": 66
        },
        {
          "x": 31,
          "y": 90
        },
        {
          "x": 30,
          "y": 108
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 298.7
      }
    },
    {
      "id": "l-lo-sf",
      "color": "#4e79a7",
      "name": "LEFT_AUTO_OFFSET into the SCORING FLOWER",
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
          "x": 42,
          "y": 114
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
        "endDeg": 90
      }
    },
    {
      "id": "l-fixmiss-lo",
      "color": "#4e79a7",
      "name": "DRAG_FIX_SHOT straight up to LEFT_AUTO_OFFSET (RIGHT not seen up: TIP 1 came late)",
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
          "x": 30,
          "y": 60
        },
        {
          "x": 31,
          "y": 95
        },
        {
          "x": 32,
          "y": 112
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 298.7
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
      "lineId": "l-garden"
    },
    {
      "kind": "path",
      "lineId": "l-up"
    },
    {
      "kind": "path",
      "lineId": "l-corner-in"
    },
    {
      "kind": "path",
      "lineId": "l-sflower"
    },
    {
      "kind": "path",
      "lineId": "l-zone-park"
    },
    {
      "kind": "path",
      "lineId": "l-fix-down"
    },
    {
      "kind": "path",
      "lineId": "l-fix-wf"
    },
    {
      "kind": "path",
      "lineId": "l-wf-up"
    },
    {
      "kind": "path",
      "lineId": "l-lo-sf"
    },
    {
      "kind": "path",
      "lineId": "l-fixmiss-lo"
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
        "PickFlower",
        "GardenGather",
        "LaunchOne",
        "SpinUp",
        "LaunchAllAimed",
        "LaunchOneAimed",
        "CatchNectar",
        "CallNectar",
        "PickFlowerLaunch",
        "CornerGather"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "Tip",
        "CameraBlind",
        "CellUp",
        "CellLastSeenUp",
        "Always",
        "NectarIn",
        "SuperPickAll"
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
        "LaunchAllAimed": 2.5,
        "LaunchOneAimed": 1.2,
        "CatchNectar": 0.6,
        "CallNectar": 0.1,
        "CornerGather": 3.0
      }
    },
    "points": {
      "RIGHT_START": [
        55.6,
        7.7,
        90
      ],
      "SOLO_GARDEN_WALL": [
        7.0,
        20.5,
        270
      ],
      "LEFT_AUTO_OFFSET": [
        40.7,
        121.1,
        298.7
      ],
      "DRAG_CORNER_IN": [
        20.0,
        133.0,
        180
      ],
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ],
      "WALL_FLOWER_STAGING": [
        23.1,
        47.2,
        180
      ],
      "DRAG_FIX_SHOT": [
        26.0,
        27.5,
        90.0
      ],
      "DRAG_ZONE_PARK": [
        13.0,
        93.0,
        180.0
      ]
    },
    "pathEnds": {
      "l-garden": "SOLO_GARDEN_WALL",
      "l-up": "LEFT_AUTO_OFFSET",
      "l-corner-in": "DRAG_CORNER_IN",
      "l-sflower": "SCORING_FLOWER_STAGING",
      "l-zone-park": "DRAG_ZONE_PARK",
      "l-fix-down": "DRAG_FIX_SHOT",
      "l-fix-wf": "WALL_FLOWER_STAGING",
      "l-wf-up": "LEFT_AUTO_OFFSET",
      "l-lo-sf": "SCORING_FLOWER_STAGING",
      "l-fixmiss-lo": "LEFT_AUTO_OFFSET"
    },
    "cards": [
      {
        "id": "c-a1",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-a2",
        "kind": "action",
        "name": "LaunchAllAimed"
      },
      {
        "id": "c-l-garden",
        "kind": "path",
        "lineId": "l-garden",
        "park": false
      },
      {
        "id": "c-a3",
        "kind": "action",
        "name": "GardenGather",
        "timeoutS": 5.5
      },
      {
        "id": "c-l-up",
        "kind": "path",
        "lineId": "l-up",
        "park": false
      },
      {
        "id": "c-f-left",
        "kind": "firstOf",
        "label": "LEFT up? (TIP 1 in: the GARDEN load at LEFT; not up, go back and fix it at RIGHT)",
        "rows": [
          {
            "when": [
              "CellUp"
            ],
            "cards": [
              {
                "id": "c-a4",
                "kind": "action",
                "name": "LaunchAllAimed"
              },
              {
                "id": "c-l-corner-in",
                "kind": "path",
                "lineId": "l-corner-in",
                "park": false
              },
              {
                "id": "c-corner-gather",
                "kind": "action",
                "name": "CornerGather",
                "timeoutS": 5.5
              },
              {
                "id": "c-l-sflower",
                "kind": "path",
                "lineId": "l-sflower",
                "park": false
              },
              {
                "id": "c-a5",
                "kind": "action",
                "name": "PickFlowerLaunch",
                "timeoutS": 8
              },
              {
                "id": "y-zone-park",
                "kind": "path",
                "lineId": "l-zone-park",
                "park": true
              },
              {
                "id": "y-catch",
                "kind": "firstOf",
                "label": "Parked: intake on for the NECTAR dropped in the LOADING ZONE, until it is in or 30 s",
                "alongside": "CatchNectar",
                "rows": [
                  {
                    "when": [
                      "NectarIn"
                    ],
                    "cards": []
                  },
                  {
                    "afterMs": 30000,
                    "matchClock": true,
                    "cards": []
                  }
                ]
              }
            ]
          },
          {
            "afterMs": 750,
            "cards": [
              {
                "id": "m-down",
                "kind": "path",
                "lineId": "l-fix-down",
                "park": false
              },
              {
                "id": "m-right",
                "kind": "firstOf",
                "label": "RIGHT still up? (fix TIP 1: the GARDEN load at RIGHT from DRAG_FIX_SHOT)",
                "rows": [
                  {
                    "when": [
                      "CellLastSeenUp"
                    ],
                    "cards": [
                      {
                        "id": "m-fix",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "m-wf",
                        "kind": "path",
                        "lineId": "l-fix-wf",
                        "park": false
                      },
                      {
                        "id": "m-wfpick",
                        "kind": "action",
                        "name": "PickFlower",
                        "timeoutS": 4.5
                      },
                      {
                        "id": "m-up",
                        "kind": "path",
                        "lineId": "l-wf-up",
                        "park": false
                      },
                      {
                        "id": "m-left",
                        "kind": "firstOf",
                        "label": "LEFT up now? (TIP 2: the load at LEFT in the super pick)",
                        "rows": [
                          {
                            "when": [
                              "CellUp"
                            ],
                            "cards": [
                              {
                                "id": "m-lo-sf",
                                "kind": "path",
                                "lineId": "l-lo-sf",
                                "park": false
                              },
                              {
                                "id": "m-super",
                                "kind": "action",
                                "name": "PickFlowerLaunch",
                                "timeoutS": 8
                              },
                              {
                                "id": "m-zone-park",
                                "kind": "path",
                                "lineId": "l-zone-park",
                                "park": true
                              },
                              {
                                "id": "m-catch",
                                "kind": "firstOf",
                                "label": "Parked: intake on for the NECTAR dropped in the LOADING ZONE, until it is in or 30 s",
                                "alongside": "CatchNectar",
                                "rows": [
                                  {
                                    "when": [
                                      "NectarIn"
                                    ],
                                    "cards": []
                                  },
                                  {
                                    "afterMs": 30000,
                                    "matchClock": true,
                                    "cards": []
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "afterMs": 750,
                            "cards": [
                              {
                                "id": "m-no-sf",
                                "kind": "path",
                                "lineId": "l-lo-sf",
                                "park": false
                              },
                              {
                                "id": "m-no-park",
                                "kind": "path",
                                "lineId": "l-zone-park",
                                "park": true
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "afterMs": 150,
                    "cards": [
                      {
                        "id": "m2-up",
                        "kind": "path",
                        "lineId": "l-fixmiss-lo",
                        "park": false
                      },
                      {
                        "id": "m2-left",
                        "kind": "firstOf",
                        "label": "LEFT up now? (TIP 2: the load at LEFT in the super pick)",
                        "rows": [
                          {
                            "when": [
                              "CellUp"
                            ],
                            "cards": [
                              {
                                "id": "m2-lo-sf",
                                "kind": "path",
                                "lineId": "l-lo-sf",
                                "park": false
                              },
                              {
                                "id": "m2-super",
                                "kind": "action",
                                "name": "PickFlowerLaunch",
                                "timeoutS": 8
                              },
                              {
                                "id": "m2-zone-park",
                                "kind": "path",
                                "lineId": "l-zone-park",
                                "park": true
                              },
                              {
                                "id": "m2-catch",
                                "kind": "firstOf",
                                "label": "Parked: intake on for the NECTAR dropped in the LOADING ZONE, until it is in or 30 s",
                                "alongside": "CatchNectar",
                                "rows": [
                                  {
                                    "when": [
                                      "NectarIn"
                                    ],
                                    "cards": []
                                  },
                                  {
                                    "afterMs": 30000,
                                    "matchClock": true,
                                    "cards": []
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "afterMs": 750,
                            "cards": [
                              {
                                "id": "m2-no-sf",
                                "kind": "path",
                                "lineId": "l-lo-sf",
                                "park": false
                              },
                              {
                                "id": "m2-no-park",
                                "kind": "path",
                                "lineId": "l-zone-park",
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
          }
        ]
      }
    ],
    "startAt": "RIGHT_START",
    "teamSpots": [
      "LEFT_AUTO_OFFSET",
      "RIGHT_START",
      "SCORING_FLOWER_STAGING",
      "WALL_FLOWER_STAGING"
    ],
    "exportName": "R-DragatronsCorner"
  }
}