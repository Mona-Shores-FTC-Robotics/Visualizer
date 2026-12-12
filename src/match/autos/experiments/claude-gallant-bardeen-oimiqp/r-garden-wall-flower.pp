{
  "version": "2.0.0",
  "timestamp": "2026-12-12T10:19:28.938Z",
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
        "x": 7,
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
      "id": "l-lo-wf",
      "color": "#4e79a7",
      "name": "LEFT_AUTO_OFFSET back down the outer lane to WALL_FLOWER_STAGING",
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
          "x": 30,
          "y": 108
        },
        {
          "x": 31,
          "y": 90
        },
        {
          "x": 31,
          "y": 66
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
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
      "id": "l-park-1",
      "color": "#9c755f",
      "name": "LEFT_AUTO_OFFSET to RIGHT_PARK",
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
          "x": 40,
          "y": 95
        },
        {
          "x": 30,
          "y": 96
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 298.7,
        "endDeg": 0,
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
                "startDeg": 298.7,
                "endDeg": 0
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 0,
                "endDeg": 0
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
      "id": "l-park-2",
      "color": "#9c755f",
      "name": "LEFT_AUTO_OFFSET to RIGHT_PARK",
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
          "x": 40,
          "y": 95
        },
        {
          "x": 30,
          "y": 96
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 298.7,
        "endDeg": 0,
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
                "startDeg": 298.7,
                "endDeg": 0
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 0,
                "endDeg": 0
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
      "id": "l-park-3",
      "color": "#9c755f",
      "name": "LEFT_AUTO_OFFSET to RIGHT_PARK",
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
          "x": 40,
          "y": 95
        },
        {
          "x": 30,
          "y": 96
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 298.7,
        "endDeg": 0,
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
                "startDeg": 298.7,
                "endDeg": 0
              }
            },
            {
              "startProgress": 0.4,
              "endProgress": 1,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 0,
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
      "lineId": "l-garden"
    },
    {
      "kind": "path",
      "lineId": "l-up"
    },
    {
      "kind": "path",
      "lineId": "l-lo-wf"
    },
    {
      "kind": "path",
      "lineId": "l-wf-up"
    },
    {
      "kind": "path",
      "lineId": "l-park-1"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "l-park-2"
    },
    {
      "kind": "path",
      "lineId": "link-2"
    },
    {
      "kind": "path",
      "lineId": "l-park-3"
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
        "CornerGather": 3
      }
    },
    "points": {
      "RIGHT_START": [
        55.6,
        7.7,
        90
      ],
      "SOLO_GARDEN_WALL": [
        7,
        20.5,
        270
      ],
      "LEFT_AUTO_OFFSET": [
        40.7,
        121.1,
        298.7
      ],
      "WALL_FLOWER_STAGING": [
        23.1,
        47.2,
        180
      ],
      "RIGHT_PARK": [
        14.5,
        96,
        0
      ]
    },
    "pathEnds": {
      "l-garden": "SOLO_GARDEN_WALL",
      "l-up": "LEFT_AUTO_OFFSET",
      "l-lo-wf": "WALL_FLOWER_STAGING",
      "l-wf-up": "LEFT_AUTO_OFFSET",
      "l-park-1": "RIGHT_PARK",
      "l-park-2": "RIGHT_PARK",
      "l-park-3": "RIGHT_PARK"
    },
    "cards": [
      {
        "id": "g-spin",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "g-pre",
        "kind": "action",
        "name": "LaunchAllAimed"
      },
      {
        "id": "g-garden",
        "kind": "path",
        "lineId": "l-garden",
        "park": false
      },
      {
        "id": "g-gather",
        "kind": "action",
        "name": "GardenGather",
        "timeoutS": 5.5
      },
      {
        "id": "g-up",
        "kind": "path",
        "lineId": "l-up",
        "park": false
      },
      {
        "id": "g-left-1",
        "kind": "firstOf",
        "label": "LEFT up by 13 s? (TIP 1 in: the GARDEN load at LEFT)",
        "rows": [
          {
            "when": [
              "CellUp"
            ],
            "cards": [
              {
                "id": "g-v1",
                "kind": "action",
                "name": "LaunchAllAimed"
              },
              {
                "id": "g-down",
                "kind": "path",
                "lineId": "l-lo-wf",
                "park": false
              },
              {
                "id": "g-wf",
                "kind": "action",
                "name": "PickFlower",
                "timeoutS": 4.5
              },
              {
                "id": "g-wf-up",
                "kind": "path",
                "lineId": "l-wf-up",
                "park": false
              },
              {
                "id": "g-left-2",
                "kind": "firstOf",
                "label": "LEFT still up? (the WALL FLOWER load at LEFT)",
                "rows": [
                  {
                    "when": [
                      "CellUp"
                    ],
                    "cards": [
                      {
                        "id": "g-v2",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "g-park-1",
                        "kind": "path",
                        "lineId": "l-park-1",
                        "park": true
                      }
                    ]
                  },
                  {
                    "afterMs": 750,
                    "cards": [
                      {
                        "id": "g-park-2",
                        "kind": "path",
                        "lineId": "l-park-2",
                        "park": true
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "afterMs": 13000,
            "matchClock": true,
            "cards": [
              {
                "id": "g-park-3",
                "kind": "path",
                "lineId": "l-park-3",
                "park": true
              }
            ]
          }
        ]
      }
    ],
    "startAt": "RIGHT_START",
    "linkPaths": [
      "link-1",
      "link-2"
    ],
    "teamSpots": [
      "LEFT_AUTO_OFFSET",
      "RIGHT_PARK",
      "RIGHT_START",
      "WALL_FLOWER_STAGING"
    ],
    "exportName": "R-GardenWallFlower"
  }
}