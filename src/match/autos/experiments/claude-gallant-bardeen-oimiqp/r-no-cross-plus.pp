{
  "version": "2.0.0",
  "timestamp": "2026-12-12T10:25:31.410Z",
  "startPoint": {
    "x": 55.6,
    "y": 7.7,
    "locked": false,
    "headingDeg": 90
  },
  "lines": [
    {
      "id": "line-rnc-hive-to-garden",
      "color": "#76b7b2",
      "name": "to WALL_FLOWER_STAGING",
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
        "startDeg": 90,
        "endDeg": 180
      }
    },
    {
      "id": "line-mw0c4s3v-5u6mr8",
      "color": "#9c755f",
      "name": "WALL_FLOWER_STAGING park",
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
        "degrees": 180
      }
    },
    {
      "id": "line-mw0c4s3s-i2nkle",
      "color": "#edc948",
      "name": "WALL_FLOWER_STAGING to RIGHT_AUTO_OFFSET",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 180,
        "endDeg": 61
      }
    },
    {
      "id": "line-mw0c4s3v-u2xhur",
      "color": "#edc948",
      "name": "RIGHT_AUTO_OFFSET park",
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
          "x": 25,
          "y": 45
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
      }
    },
    {
      "id": "link-2",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 61
      }
    },
    {
      "id": "line-rnc-offset-to-flower",
      "color": "#edc948",
      "name": "RIGHT_AUTO_OFFSET to R_GARDEN_WALL (R-RightUnderHive's way in: along y 21, turned early)",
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
          "x": 20,
          "y": 21
        }
      ],
      "heading": {
        "type": "piecewise",
        "startDeg": 61,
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
                "startDeg": 61,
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
      "id": "line-mw0c4s3v-i79x23",
      "color": "#9c755f",
      "name": "R_GARDEN_WALL park",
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
          "x": 28,
          "y": 55
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 0
      }
    },
    {
      "id": "link-3",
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
      "id": "line-rnc-garden-sweep",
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
      "id": "line-mw0c4s3r-aq2td0",
      "color": "#9c755f",
      "name": "GARDEN_SWEEP_END to RIGHT_AUTO_OFFSET",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 61
      }
    },
    {
      "id": "line-rnc-offset-park-3",
      "color": "#edc948",
      "name": "RIGHT_AUTO_OFFSET park",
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
          "x": 25,
          "y": 45
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
      }
    },
    {
      "id": "link-4",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 421
      }
    },
    {
      "id": "line-mw0c4s3s-94a0vo",
      "color": "#f28e2b",
      "name": "to RIGHT_PARK",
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
          "x": 15.997166640885917,
          "y": 48.29877451345818
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
      }
    },
    {
      "id": "link-5",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 421
      }
    },
    {
      "id": "line-mwdn0a02-rnpv3",
      "color": "#f28e2b",
      "name": "to RIGHT_PARK",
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
          "x": 15.997166640885917,
          "y": 48.29877451345818
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
      }
    },
    {
      "id": "link-6",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 61
      }
    },
    {
      "id": "line-rnc-topup-cross",
      "color": "#9c755f",
      "name": "wall side to LEFT_AUTO_OFFSET",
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
          "x": 35,
          "y": 25
        },
        {
          "x": 20,
          "y": 70
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 298.7
      }
    },
    {
      "id": "line-rnc-offset-park",
      "color": "#9c755f",
      "name": "LEFT_AUTO_OFFSET park",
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
      "id": "link-7",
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
        "degrees": -61.299999999999955
      }
    },
    {
      "id": "line-rncp-into-flower",
      "color": "#9c755f",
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
      "id": "line-rncp-flower-guard-park",
      "color": "#9c755f",
      "name": "SCORING_FLOWER_STAGING park",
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
          "y": 100
        },
        {
          "x": 30,
          "y": 96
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
                "endDeg": 0
              }
            },
            {
              "startProgress": 0.6,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 0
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
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 449.99999999999994
      }
    },
    {
      "id": "line-rncp-flower-park",
      "color": "#9c755f",
      "name": "SCORING_FLOWER_STAGING to RIGHT_PARK",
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
          "y": 100
        },
        {
          "x": 30,
          "y": 96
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
                "endDeg": 0
              }
            },
            {
              "startProgress": 0.6,
              "endProgress": 1,
              "interpolationType": "constant",
              "parameters": {
                "degrees": 0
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
        "x": 40.7,
        "y": 121.1
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": -61.299999999999955
      }
    },
    {
      "id": "line-rnc-topup-park-2",
      "color": "#9c755f",
      "name": "to RIGHT_PARK",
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
      "id": "link-10",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 61
      }
    },
    {
      "id": "line-mw49lw1p-d68tx4",
      "color": "#4e79a7",
      "name": "to RIGHT_PARK",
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
          "x": 17.99745547073791,
          "y": 42.69799875351612
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
      }
    },
    {
      "id": "link-11",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 61
      }
    },
    {
      "id": "line-rnc-wait-park-2",
      "color": "#4e79a7",
      "name": "to RIGHT_PARK",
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
          "x": 17.99745547073791,
          "y": 42.69799875351612
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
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
      "lineId": "line-rnc-hive-to-garden"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s3v-5u6mr8"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s3s-i2nkle"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s3v-u2xhur"
    },
    {
      "kind": "path",
      "lineId": "link-2"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-offset-to-flower"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s3v-i79x23"
    },
    {
      "kind": "path",
      "lineId": "link-3"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-garden-sweep"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s3r-aq2td0"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-offset-park-3"
    },
    {
      "kind": "path",
      "lineId": "link-4"
    },
    {
      "kind": "path",
      "lineId": "line-mw0c4s3s-94a0vo"
    },
    {
      "kind": "path",
      "lineId": "link-5"
    },
    {
      "kind": "path",
      "lineId": "line-mwdn0a02-rnpv3"
    },
    {
      "kind": "path",
      "lineId": "link-6"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-topup-cross"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-offset-park"
    },
    {
      "kind": "path",
      "lineId": "link-7"
    },
    {
      "kind": "path",
      "lineId": "line-rncp-into-flower"
    },
    {
      "kind": "path",
      "lineId": "line-rncp-flower-guard-park"
    },
    {
      "kind": "path",
      "lineId": "link-8"
    },
    {
      "kind": "path",
      "lineId": "line-rncp-flower-park"
    },
    {
      "kind": "path",
      "lineId": "link-9"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-topup-park-2"
    },
    {
      "kind": "path",
      "lineId": "link-10"
    },
    {
      "kind": "path",
      "lineId": "line-mw49lw1p-d68tx4"
    },
    {
      "kind": "path",
      "lineId": "link-11"
    },
    {
      "kind": "path",
      "lineId": "line-rnc-wait-park-2"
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
        "Always",
        "CellLastSeenUp"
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
        "LaunchAllAimed": 2.5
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
      "RIGHT_PARK": [
        14.5,
        96,
        0
      ],
      "LEFT_AUTO_OFFSET": [
        40.7,
        121.1,
        298.7
      ],
      "R_GARDEN_WALL": [
        7,
        20.5,
        270
      ],
      "RIGHT_AUTO_OFFSET": [
        32.1,
        16.4,
        61
      ],
      "GARDEN_SWEEP_END": [
        34,
        9.8,
        270
      ],
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ]
    },
    "pathEnds": {
      "line-mw0c4s3r-aq2td0": "RIGHT_AUTO_OFFSET",
      "line-mw0c4s3s-i2nkle": "RIGHT_AUTO_OFFSET",
      "line-mw0c4s3s-94a0vo": "RIGHT_PARK",
      "line-mw0c4s3v-i79x23": "RIGHT_PARK",
      "line-mw0c4s3v-u2xhur": "RIGHT_PARK",
      "line-mw0c4s3v-5u6mr8": "RIGHT_PARK",
      "line-mw49lw1p-d68tx4": "RIGHT_PARK",
      "line-mwdn0a02-rnpv3": "RIGHT_PARK",
      "line-rnc-topup-cross": "LEFT_AUTO_OFFSET",
      "line-rnc-offset-park": "RIGHT_PARK",
      "line-rnc-topup-park-2": "RIGHT_PARK",
      "line-rnc-wait-park-2": "RIGHT_PARK",
      "line-rnc-hive-to-garden": "WALL_FLOWER_STAGING",
      "line-rnc-offset-to-flower": "R_GARDEN_WALL",
      "line-rnc-offset-park-3": "RIGHT_PARK",
      "line-rnc-garden-sweep": "GARDEN_SWEEP_END",
      "line-rncp-into-flower": "SCORING_FLOWER_STAGING",
      "line-rncp-flower-guard-park": "RIGHT_PARK",
      "line-rncp-flower-park": "RIGHT_PARK"
    },
    "cards": [
      {
        "id": "c-mw0c4s3r-bal3u",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-mw0c4s3r-6hhtw",
        "kind": "action",
        "name": "LaunchAllAimed"
      },
      {
        "id": "c-rnc-hive-to-garden",
        "kind": "path",
        "lineId": "line-rnc-hive-to-garden",
        "park": false
      },
      {
        "id": "c-mw0c4s3s-qxusx",
        "kind": "action",
        "name": "PickFlower",
        "timeoutS": 8
      },
      {
        "id": "c-mw0c4s3s-78mu4",
        "kind": "path",
        "lineId": "line-mw0c4s3s-i2nkle",
        "park": false
      },
      {
        "id": "c-mw0c4s3s-hwpec",
        "kind": "firstOf",
        "label": "Wait for TIP or CELL up",
        "rows": [
          {
            "when": [
              "CellUp"
            ],
            "cards": [
              {
                "id": "c-mw0c4s3s-1hcr0",
                "kind": "action",
                "name": "LaunchAllAimed"
              },
              {
                "id": "c-rnc-offset-to-flower",
                "kind": "path",
                "lineId": "line-rnc-offset-to-flower",
                "park": false
              },
              {
                "id": "c-mw0c4s3r-15n6i",
                "kind": "action",
                "name": "GardenGather",
                "timeoutS": 5.5
              },
              {
                "id": "c-rnc-garden-sweep",
                "kind": "path",
                "lineId": "line-rnc-garden-sweep",
                "park": false,
                "through": true
              },
              {
                "id": "c-mw0c4s3r-dm3v0",
                "kind": "path",
                "lineId": "line-mw0c4s3r-aq2td0",
                "park": false
              },
              {
                "id": "c-mwdn0a02-rncv3",
                "kind": "firstOf",
                "label": "RIGHT CELL back up?",
                "rows": [
                  {
                    "when": [
                      "CellUp"
                    ],
                    "cards": [
                      {
                        "id": "c-mw0c4s3s-bj8i6",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "c-mw0c4s3s-nvtgs",
                        "kind": "path",
                        "lineId": "line-mw0c4s3s-94a0vo",
                        "park": true
                      }
                    ]
                  },
                  {
                    "afterMs": 26000,
                    "matchClock": true,
                    "cards": [
                      {
                        "id": "c-mwdn0a02-rnpv3",
                        "kind": "path",
                        "lineId": "line-mwdn0a02-rnpv3",
                        "park": true
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "afterMs": 17000,
            "matchClock": true,
            "adjustable": true,
            "tip": 2,
            "cards": [
              {
                "id": "c-rnc-if-no-tip2",
                "kind": "firstOf",
                "label": "if no TIP 2: CROSS AND FIX IT or WAIT FOR PARTNER",
                "rows": [
                  {
                    "when": [
                      "if no TIP 2"
                    ],
                    "label": "CROSS AND FIX IT",
                    "cards": [
                      {
                        "id": "c-rnc-topup-cross",
                        "kind": "path",
                        "lineId": "line-rnc-topup-cross",
                        "park": false
                      },
                      {
                        "id": "c-rnc-left-up",
                        "kind": "firstOf",
                        "label": "LEFT CELL still up? (the load and the FLOWER at LEFT in the super pick)",
                        "rows": [
                          {
                            "when": [
                              "CellUp"
                            ],
                            "cards": [
                              {
                                "id": "c-rncp-into-flower",
                                "kind": "path",
                                "lineId": "line-rncp-into-flower",
                                "park": false
                              },
                              {
                                "id": "c-rncp-super",
                                "kind": "action",
                                "name": "PickFlowerLaunch",
                                "timeoutS": 8
                              },
                              {
                                "id": "c-rncp-flower-park",
                                "kind": "path",
                                "lineId": "line-rncp-flower-park",
                                "park": true
                              }
                            ]
                          },
                          {
                            "afterMs": 750,
                            "cards": [
                              {
                                "id": "c-rnc-topup-park-2",
                                "kind": "path",
                                "lineId": "line-rnc-topup-park-2",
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
                    "label": "WAIT FOR PARTNER",
                    "cards": [
                      {
                        "id": "c-rnc-right-up-23",
                        "kind": "firstOf",
                        "label": "RIGHT CELL up by 23 s?",
                        "rows": [
                          {
                            "when": [
                              "CellUp"
                            ],
                            "cards": [
                              {
                                "id": "c-rnc-wait-launch",
                                "kind": "action",
                                "name": "LaunchAllAimed"
                              },
                              {
                                "id": "c-mw49lw1p-64sdq",
                                "kind": "path",
                                "lineId": "line-mw49lw1p-d68tx4",
                                "park": true
                              }
                            ]
                          },
                          {
                            "afterMs": 23000,
                            "matchClock": true,
                            "cards": [
                              {
                                "id": "c-rnc-wait-park-2",
                                "kind": "path",
                                "lineId": "line-rnc-wait-park-2",
                                "park": true
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                "choice": "if no TIP 2"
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
      "link-9",
      "link-10",
      "link-11"
    ],
    "parkFrom": {
      "c-rnc-hive-to-garden": "line-mw0c4s3v-5u6mr8",
      "c-mw0c4s3s-78mu4": "line-mw0c4s3v-u2xhur",
      "c-rnc-offset-to-flower": "line-mw0c4s3v-i79x23",
      "c-mw0c4s3r-dm3v0": "line-rnc-offset-park-3",
      "c-rnc-topup-cross": "line-rnc-offset-park",
      "c-rncp-into-flower": "line-rncp-flower-guard-park"
    },
    "teamSpots": [
      "LEFT_AUTO_OFFSET",
      "RIGHT_AUTO_OFFSET",
      "RIGHT_PARK",
      "RIGHT_START",
      "SCORING_FLOWER_STAGING",
      "WALL_FLOWER_STAGING"
    ],
    "exportName": "R-NoCrossPlus"
  }
}