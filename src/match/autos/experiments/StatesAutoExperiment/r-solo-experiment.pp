{
  "version": "2.0.0",
  "timestamp": "2026-12-10T16:59:40.186Z",
  "startPoint": {
    "x": 55.6,
    "y": 7.7,
    "locked": false,
    "headingDeg": 90
  },
  "lines": [
    {
      "id": "start-garden",
      "color": "#4e79a7",
      "name": "RIGHT_START to R_GARDEN_WALL (onto the alliance wall, turned early)",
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
          "y": 21
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 90,
        "endDeg": 270,
        "degrees": 0,
        "reverse": false,
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.6,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 270
              }
            },
            {
              "startProgress": 0.6,
              "endProgress": 1,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 270
              }
            }
          ]
        }
      }
    },
    {
      "id": "garden-park",
      "color": "#f28e2b",
      "name": "guard after start-garden: R_GARDEN_WALL to RIGHT_PARK_WALL",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 92.5
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 30
        },
        {
          "x": 30,
          "y": 46
        },
        {
          "x": 16,
          "y": 62
        },
        {
          "x": 14,
          "y": 72
        }
      ],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "link-1",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 7,
        "y": 20.5
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": -90
      }
    },
    {
      "id": "garden-sweep",
      "color": "#b07aa1",
      "name": "R_GARDEN_WALL down onto the audience wall and along it to GARDEN_SWEEP_END (intake on: the GARDEN piece it missed)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 34,
        "y": 9.8
      },
      "controlPoints": [
        {
          "x": 11.5,
          "y": 9.8
        },
        {
          "x": 11.5,
          "y": 9.8
        },
        {
          "x": 13,
          "y": 9.8
        },
        {
          "x": 16,
          "y": 9.8
        },
        {
          "x": 20,
          "y": 9.8
        }
      ],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "garden-look",
      "color": "#59a14f",
      "name": "GARDEN_SWEEP_END round the corner into the corridor under the HIVE to R_HIVE_LOOK, turning to face up it (camera on the HIVE: TIP 1?)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 60.5,
        "y": 26
      },
      "controlPoints": [
        {
          "x": 48,
          "y": 9.8
        },
        {
          "x": 60.5,
          "y": 11
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.45,
              "interpolationType": "linear",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 270,
                "endDeg": 360
              }
            },
            {
              "startProgress": 0.45,
              "endProgress": 1,
              "interpolationType": "tangential",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {}
            }
          ]
        }
      }
    },
    {
      "id": "look-park",
      "color": "#f28e2b",
      "name": "guard after garden-look: R_HIVE_LOOK to RIGHT_PARK_WALL",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 92.5
      },
      "controlPoints": [
        {
          "x": 34,
          "y": 30
        },
        {
          "x": 16,
          "y": 62
        },
        {
          "x": 14,
          "y": 76
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 270
      }
    },
    {
      "id": "link-2",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 60.5,
        "y": 26
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "look-sf",
      "color": "#59a14f",
      "name": "TIP 1 seen: R_HIVE_LOOK on up the corridor under the HIVE, into SCORING_FLOWER_STAGING from below",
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
          "x": 61.5,
          "y": 80
        },
        {
          "x": 61.5,
          "y": 118
        },
        {
          "x": 47.2,
          "y": 110
        }
      ],
      "heading": {
        "type": "tangential",
        "reverse": false
      }
    },
    {
      "id": "sf-wall-flower",
      "color": "#b07aa1",
      "name": "Parks RIGHT: SCORING_FLOWER_STAGING down to WALL_FLOWER_STAGING for the WALL FLOWER",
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
          "x": 40,
          "y": 112
        },
        {
          "x": 28,
          "y": 100
        },
        {
          "x": 26,
          "y": 60
        },
        {
          "x": 32,
          "y": 47.2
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
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "startDeg": 90,
                "endDeg": 255
              }
            },
            {
              "startProgress": 0.3,
              "endProgress": 1,
              "interpolationType": "tangential",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {}
            }
          ]
        }
      }
    },
    {
      "id": "wall-flower-launch",
      "color": "#ff9da7",
      "name": "Parks RIGHT: WALL_FLOWER_STAGING out to R_WALL_FLOWER_LAUNCH, turned so the camera sees RIGHT",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 28.0,
        "y": 36.0
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 40.0
      }
    },
    {
      "id": "launch-park",
      "color": "#ff9da7",
      "name": "R_WALL_FLOWER_LAUNCH up the wall to RIGHT_PARK_WALL",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 92.5
      },
      "controlPoints": [
        {
          "x": 20,
          "y": 62
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 40.0,
        "endDeg": 270
      }
    },
    {
      "id": "link-6",
      "color": "#ff9da7",
      "name": "Link (never driven)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 28.0,
        "y": 36.0
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 40.0
      }
    },
    {
      "id": "launch-park-none",
      "color": "#ff9da7",
      "name": "RIGHT not up: R_WALL_FLOWER_LAUNCH up the wall to RIGHT_PARK_WALL",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 92.5
      },
      "controlPoints": [
        {
          "x": 20,
          "y": 62
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 40.0,
        "endDeg": 270
      }
    },
    {
      "id": "link-3",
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
      "id": "sf-left-park",
      "color": "#ff9da7",
      "name": "Parks LEFT: SCORING_FLOWER_STAGING across to LEFT_PARK",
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
        "x": 60.5,
        "y": 26
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "look-right",
      "color": "#edc948",
      "name": "No TIP 1: R_HIVE_LOOK back to RIGHT_AUTO_HIVE, still facing the HIVE",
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
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "right-hive-park",
      "color": "#ff9da7",
      "name": "No TIP 1: RIGHT_AUTO_HIVE to the park (outer lane)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 92.5
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 40
        },
        {
          "x": 16,
          "y": 62
        },
        {
          "x": 14,
          "y": 72
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 90
      }
    },
    {
      "id": "link-5",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 59.2,
        "y": 20.9
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "right-hive-left-park",
      "color": "#ff9da7",
      "name": "No TIP 1, parks LEFT: RIGHT_AUTO_HIVE up the corridor under the HIVE and across to LEFT_PARK",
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
          "x": 62,
          "y": 40
        },
        {
          "x": 62,
          "y": 100
        },
        {
          "x": 62,
          "y": 121
        },
        {
          "x": 50,
          "y": 121
        }
      ],
      "heading": {
        "type": "piecewise",
        "piecewiseHeading": {
          "segments": [
            {
              "startProgress": 0,
              "endProgress": 0.75,
              "interpolationType": "constant",
              "reversed": false,
              "continueFromPrevious": false,
              "parameters": {
                "degrees": 90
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
      "lineId": "start-garden"
    },
    {
      "kind": "path",
      "lineId": "garden-park"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "garden-sweep"
    },
    {
      "kind": "path",
      "lineId": "garden-look"
    },
    {
      "kind": "path",
      "lineId": "look-park"
    },
    {
      "kind": "path",
      "lineId": "link-2"
    },
    {
      "kind": "path",
      "lineId": "look-sf"
    },
    {
      "kind": "path",
      "lineId": "sf-wall-flower"
    },
    {
      "kind": "path",
      "lineId": "wall-flower-launch"
    },
    {
      "kind": "path",
      "lineId": "launch-park"
    },
    {
      "kind": "path",
      "lineId": "link-6"
    },
    {
      "kind": "path",
      "lineId": "launch-park-none"
    },
    {
      "kind": "path",
      "lineId": "link-3"
    },
    {
      "kind": "path",
      "lineId": "sf-left-park"
    },
    {
      "kind": "path",
      "lineId": "link-4"
    },
    {
      "kind": "path",
      "lineId": "look-right"
    },
    {
      "kind": "path",
      "lineId": "right-hive-park"
    },
    {
      "kind": "path",
      "lineId": "link-5"
    },
    {
      "kind": "path",
      "lineId": "right-hive-left-park"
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
        "GardenGatherAlongWall",
        "LaunchAllAimed",
        "PickFlowerLaunch"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "CellUp",
        "Tip",
        "CameraBlind",
        "Always"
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
        "GardenGatherAlongWall": 3,
        "LaunchAllAimed": 2.5
      }
    },
    "points": {
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ],
      "RIGHT_PARK_WALL": [
        14.5,
        92.5,
        270
      ],
      "RIGHT_START": [
        55.6,
        7.7,
        90
      ],
      "RIGHT_AUTO_HIVE": [
        59.2,
        20.9,
        96.1
      ],
      "LEFT_PARK": [
        14.5,
        120,
        0
      ],
      "GARDEN_SWEEP_END": [
        34,
        9.8,
        270
      ],
      "R_GARDEN_WALL": [
        7,
        20.5,
        270
      ],
      "R_HIVE_LOOK": [
        60.5,
        26,
        90
      ],
      "WALL_FLOWER_STAGING": [
        23.1,
        47.2,
        180
      ],
      "R_WALL_FLOWER_LAUNCH": [
        28.0,
        36.0,
        40.0
      ]
    },
    "pathEnds": {
      "start-garden": "R_GARDEN_WALL",
      "garden-park": "RIGHT_PARK_WALL",
      "garden-sweep": "GARDEN_SWEEP_END",
      "sf-wall-flower": "WALL_FLOWER_STAGING",
      "sf-left-park": "LEFT_PARK",
      "garden-look": "R_HIVE_LOOK",
      "look-sf": "SCORING_FLOWER_STAGING",
      "look-right": "RIGHT_AUTO_HIVE",
      "right-hive-left-park": "LEFT_PARK",
      "right-hive-park": "RIGHT_PARK_WALL",
      "look-park": "RIGHT_PARK_WALL",
      "wall-flower-launch": "R_WALL_FLOWER_LAUNCH",
      "launch-park": "RIGHT_PARK_WALL",
      "launch-park-none": "RIGHT_PARK_WALL"
    },
    "cards": [
      {
        "id": "c1-spinup",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c2-launchall",
        "kind": "action",
        "name": "LaunchAllAimed"
      },
      {
        "id": "c3-start-garden",
        "kind": "path",
        "lineId": "start-garden",
        "park": false
      },
      {
        "id": "c4-gardengather",
        "kind": "action",
        "name": "GardenGather",
        "timeoutS": 5.5
      },
      {
        "id": "c-garden-sweep",
        "kind": "path",
        "lineId": "garden-sweep",
        "park": false
      },
      {
        "id": "c-garden-look",
        "kind": "path",
        "lineId": "garden-look",
        "park": false
      },
      {
        "id": "c-look",
        "kind": "firstOf",
        "label": "TIP 1 seen? (LEFT up: on to the super FLOWER pick; not seen in 0.6 s: back to RIGHT)",
        "rows": [
          {
            "when": [
              "LeftCellUp"
            ],
            "cards": [
              {
                "id": "c-look-sf",
                "kind": "path",
                "lineId": "look-sf",
                "park": false
              },
              {
                "id": "c-super-pick",
                "kind": "action",
                "name": "PickFlowerLaunch",
                "timeoutS": 8
              },
              {
                "id": "c-partner-park",
                "kind": "firstOf",
                "label": "Parks: RIGHT (the WALL FLOWER, then low on the wall; L-ShootPark parks LEFT) or LEFT (high on the wall; L-ShootPark parks RIGHT)",
                "rows": [
                  {
                    "when": [
                      "Parks"
                    ],
                    "label": "RIGHT",
                    "cards": [
                      {
                        "id": "c-sf-wall-flower",
                        "kind": "path",
                        "lineId": "sf-wall-flower",
                        "park": false
                      },
                      {
                        "id": "c-wall-pick",
                        "kind": "action",
                        "name": "PickFlower",
                        "timeoutS": 4.5
                      },
                      {
                        "id": "c-wall-launch-drive",
                        "kind": "path",
                        "lineId": "wall-flower-launch",
                        "park": false
                      },
                      {
                        "id": "c-wall-right-check",
                        "kind": "firstOf",
                        "label": "RIGHT up? (TIP 2 in: the WALL FLOWER load at RIGHT, then park if time allows; not seen in 0.75 s: park)",
                        "rows": [
                          {
                            "when": [
                              "RightCellUp"
                            ],
                            "cards": [
                              {
                                "id": "c-wall-launch",
                                "kind": "action",
                                "name": "LaunchAllAimed"
                              },
                              {
                                "id": "c-wall-launch-park",
                                "kind": "path",
                                "lineId": "launch-park",
                                "park": true
                              }
                            ]
                          },
                          {
                            "afterMs": 750,
                            "cards": [
                              {
                                "id": "c-wall-launch-park-none",
                                "kind": "path",
                                "lineId": "launch-park-none",
                                "park": true
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "afterMs": 0,
                    "label": "LEFT",
                    "cards": [
                      {
                        "id": "c-sf-left-park",
                        "kind": "path",
                        "lineId": "sf-left-park",
                        "park": true
                      }
                    ]
                  }
                ],
                "choice": "Parks"
              }
            ]
          },
          {
            "afterMs": 600,
            "cards": [
              {
                "id": "c-look-right",
                "kind": "path",
                "lineId": "look-right",
                "park": false
              },
              {
                "id": "c-right-check",
                "kind": "firstOf",
                "label": "RIGHT still up? (TIP 1 not in: the GARDEN load at RIGHT)",
                "rows": [
                  {
                    "when": [
                      "RightCellUp"
                    ],
                    "cards": [
                      {
                        "id": "c-right-launch",
                        "kind": "action",
                        "name": "LaunchAll"
                      }
                    ]
                  },
                  {
                    "afterMs": 750,
                    "cards": []
                  }
                ]
              },
              {
                "id": "c-right-park-choice",
                "kind": "firstOf",
                "label": "Parks: RIGHT (low on the wall) or LEFT (up under the HIVE and across, high on the wall)",
                "rows": [
                  {
                    "when": [
                      "Parks"
                    ],
                    "label": "RIGHT",
                    "cards": [
                      {
                        "id": "c-right-park",
                        "kind": "path",
                        "lineId": "right-hive-park",
                        "park": true
                      }
                    ]
                  },
                  {
                    "afterMs": 0,
                    "label": "LEFT",
                    "cards": [
                      {
                        "id": "c-right-left-park",
                        "kind": "path",
                        "lineId": "right-hive-left-park",
                        "park": true
                      }
                    ]
                  }
                ],
                "choice": "Parks"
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
      "link-6"
    ],
    "parkFrom": {
      "c3-start-garden": "garden-park",
      "c-garden-look": "look-park"
    },
    "teamSpots": [
      "LEFT_PARK",
      "RIGHT_AUTO_HIVE",
      "RIGHT_START",
      "SCORING_FLOWER_STAGING",
      "WALL_FLOWER_STAGING"
    ],
    "exportName": "R-Solo-Experiment"
  }
}