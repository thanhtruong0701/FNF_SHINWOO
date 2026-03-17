<template>
  <v-container fluid v-resize="onResize">
    <v-card :height="this._calculateHeight(this.formContainerHeight)">
      <v-row class="px-2 py-0 d-flex justify-between align-center">
        <v-col md="2" class="d-flex justify-between align-center">
          <BaseSelect
            item-value="CODE"
            item-text="NAME"
            :label="$t('value')"
            :lstData="lstFactory"
            v-model="selectedFactory"
            null
            class="justify-space-around px-1"
            style="min-width: 50% !important"
          >
          </BaseSelect>
          <BaseSelect
            :label="$t('average_by')"
            v-model="average_by"
            :lstData="average_by_list"
            item-text="NAME"
            item-value="CODE"
          />
        </v-col>
        <v-col lg="3" cols="12" class="d-flex align-center">
          <label>{{ $t("standard_time") }}: &nbsp;</label>
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="standard_time"
            :label="$t('standard_time')"
            :placeholder="$t('standard_time')"
            :hint="$t('standard_time')"
            @valueChanged="changedStandardTime"
            class="pr-2"
          />
        </v-col>
        <v-col lg="1" cols="12">
          <BaseSelect
            :label="$t('period')"
            v-model="period"
            :lstData="period_list"
            item-text="NAME"
            item-value="CODE"
          />
        </v-col>
        <v-col lg="3" cols="12" class="d-flex justify-between align-center">
          <v-btn icon tile color="success" @click="minusPeriod">
            <v-icon>mdi-skip-previous</v-icon>
          </v-btn>
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="date_to"
            :label="$t('date_to')"
            :placeholder="$t('date_to')"
            :hint="$t('date_to')"
            @valueChanged="changedToDate"
            class=""
          />
          -
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="date_from"
            :label="$t('date_from')"
            :placeholder="$t('date_from')"
            :hint="$t('date_from')"
            @valueChanged="changedFromDate"
            class=""
          />
          <v-btn icon tile color="success" @click="addPeriod">
            <v-icon>mdi-skip-next</v-icon>
          </v-btn>
        </v-col>
        <v-col md="1" class="d-flex justify-end">
          <BaseButton
            icon_type="search"
            btn_text="Search"
            @onclick="onSearch"
          />
        </v-col>
      </v-row>
      <v-row class="px-2 py-0">
        <v-col lg="2" md="2">
          <v-row>
            <v-col cols="12">
              <v-card
                :height="_calculateHeight(formContainerHeight, 85)"
                outlined
                class="overflow-x-overlay"
              >
                <GwTreeView
                  ref="treeView"
                  :items="selectedFactory == 1 ? items : items2"
                  keyValue="id"
                  keyDisplay="name"
                  height="100%"
                  checkBoxesMode="selectAll"
                  itemsExpr="children"
                  @onSelectionChanged="onSelectionChanged"
                />
              </v-card>
            </v-col>
          </v-row>
        </v-col>
        <v-col lg="10" md="10">
          <v-row>
            <v-col>
              <BaseGridView
                ref="grdFactors"
                :header="this.grid_set_data"
                :setting="true"
                :autoresize="false"
                :headertype="1"
                :height="this._calculateHeight(this.formContainerHeight, 85)"
                @cellDblClick="onDblClickCell"
              />
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-card>
    <ChartDialog
      ref="refChart"
      :tag="tag"
      :time="time"
      :factory="selectedFactory"
      @onReport="onReport"
    />
  </v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    ChartDialog: () => import("@/components/dialog/ChartDialog_medf030"),
  },

  data: () => ({
    grid_set_data: [],
    dlg_View: false,
    date_from: "",
    date_to: "",
    dt_from: "",
    dt_to: "",
    standard_time: new Date(),
    period: "1",
    lstFactory: [
      { NAME: "Factory #1", CODE: 1 },
      { NAME: "Factory #2", CODE: 2 },
    ],
    selectedFactory: 1,
    data: [
      {
        item: "Unit",
      },
    ],
    average_by_list: [
      { CODE: "min", NAME: "Min" },
      { CODE: "hour", NAME: "Hour" },
      { CODE: "day", NAME: "Day" },
      // {CODE:'week',VALUE:"Week"},
      { CODE: "month", NAME: "Month" },
    ],
    period_list: [
      { CODE: "1", NAME: "1 hour" },
      { CODE: "8", NAME: "8 hours" },
      { CODE: "24", NAME: "24 hours" },
      { CODE: "48", NAME: "48 hours" },
      { CODE: "72", NAME: "72 hours" },
      { CODE: "720", NAME: "30 days" },
    ],
    average_by: "min",
    selection: [],
    items2: [
      {
        id: 1,
        name: "Line Speed",
        field: "Program-P01_System_Line_Out_Master_Ramped_Speed",
      },
      {
        id: 2,
        name: "Stretch",
        children: [
          {
            id: 2.1,
            name: "Total Stretch",
            field: "Program-P01_System_calc_total_stretch",
          },
          {
            id: 2.2,
            name: "Dip Zone",
            field: "Program-P21_Tension_Stand_1_calc_stretch"
          },
          {
            id: 2.3,
            name: "Ovens 1 and 2",
            field: "Program-P22_Tension_Stand_2_calc_stretch"
          },
          {
            id: 2.4,
            name: "Oven 3",
            field: "Program-P23_Tension_Stand_3_calc_stretch"
          },
          {
            id: 2.5,
            name: "Oven 4",
            field: "Program-P25_Tension_Stand_5_calc_stretch"
          },
          {
            id: 2.6,
            name: "Oven 5",
            field: "Program-P26_Tension_Stand_6_calc_stretch"
          }
        ]
      },
      {
        id: 3,
        name: "Tension",
        children: [
          {
            id: 186,
            name: "Let Off",
            field: "Program-P10_Letoff_ai_tension_fb",
          },
          {
            id: 187,
            name: "Dip Zone",
            field: "Program-P21_Tension_Stand_1_ai_tension_fb",
          },
          {
            id: 188,
            name: "Oven 1 and 2",
            field: "Program-P22_Tension_Stand_2_ai_tension_fb",
          },
          {
            id: 189,
            name: "Oven 3",
            field: "Program-P23_Tension_Stand_3_ai_tension_fb",
          },
          {
            id: 190,
            name: "Oven 4",
            field: "Program-P25_Tension_Stand_5_ai_tension_fb",
          },
          {
            id: 191,
            name: "Oven 5",
            field: "Program-P26_Tension_Stand_6_ai_tension_fb",
          },
        ],
      },
      {
        id: 4,
        name: "1dep_squeeze_roll_pressure",
        field: "Program-P81_Dip_Tank_1_ai_squeeze_prs",
      },
      {
        id: 5,
        name: "Temperatures",
        children: [
          {
            id: 6,
            name: "Oven 1 Upper",
            field: "Program-P52_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 7,
            name: "Oven 1 Lower",
            field: "Program-P51_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 8,
            name: "Oven 2 Upper",
            field: "Program-P57_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 9,
            name: "Oven 2 Lower",
            field: "Program-P56_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 10,
            name: "Oven 3 Upper",
            field: "Program-P62_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 11,
            name: "Oven 3 Lower",
            field: "Program-P61_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 12,
            name: "Oven 4 Upper",
            field: "Program-P67_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 13,
            name: "Oven 4 Lower",
            field: "Program-P66_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 14,
            name: "Oven 5 Upper",
            field: "Program-P72_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 15,
            name: "Oven 5 Lower",
            field: "Program-P71_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
          },
        ],
      },
      {
        id: 16,
        name: "Vacuum Extractor Dip 1",
        children: [
          {
            id: 16.1,
            name: "1dip Vacuum A",
            children: [
              {
                id: 16.2,
                name: "Setting",
                field: "T000_recipe_active_diptank_1_vacA_sp"
              },
              {
                id: 16.3,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_vac_prs_A"
              }
            ]
          },
          {
            id: 17,
            name: "1dip Vacuum B",
            children: [
              {
                id: 17.1,
                name: "Setting",
                field: "T000_recipe_active_diptank_1_vacB_sp"
              },
              {
                id: 17.2,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_vac_prs_B"
              }
            ]
          },
          {
            id: 18,
            name: "1dip Vacuum Motor A Speed",
            children: [
              {
                id: 18.1,
                name: "Setting",
                field: "T000_recipe_active_diptank_1_vacA_speed_sp"
              },
              {
                id: 18.2,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_pct"
              }
            ]
          },
          {
            id: 19,
            name: "1dip Vacuum Motor B Speed",
            children: [
              {
                id: 19.1,
                name: "Setting",
                field: "T000_recipe_active_diptank_1_vacB_speed_sp"
              },
              {
                id: 19.2,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_ebb_pct"
              }
            ]
          },
          {
            id: 20,
            name: "Freq (Hz)",
            children: [
              {
                id: 20.1,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_hz"
              }
            ]
          },
          {
            id: 21,
            name: "Percent",
            children: [
              { 
                id: 21.1,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_pct_2"
              }
            ]
          },
          {
            id: 22,
            name: "Current",
            children: [
              { 
                id: 22.1,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_amps"
              }
            ]
          },
          
        ]
      },
      
      {
        id: 23,
        name: "Vacuum Extractor Dip 2",
        children: [
          {
            id: 23.1,
            name: "2dip Vacuum A",
            children: [
              {
                id: 23.2,
                name: "Setting",
                field: "T000_recipe_active_diptank_2_vacA_sp"
              },
              {
                id: 23.3,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_vac_prs_A"
              }
            ]
          },
          {
            id: 24,
            name: "2dip Vacuum B",
            children: [
              {
                id: 24.1,
                name: "Setting",
                field: "T000_recipe_active_diptank_2_vacB_sp"
              },
              {
                id: 24.2,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_vac_prs_B"
              }
            ]
          },
          {
            id: 25,
            name: "2dip Vacuum Motor A Speed",
            children: [
              {
                id: 25.1,
                name: "Setting",
                field: "T000_recipe_active_diptank_2_vacA_speed_sp"
              },
              {
                id: 25.2,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_eba_pct"
              }
            ]
          },
          {
            id: 26,
            name: "2dip Vacuum Motor B Speed",
            children: [
              {
                id: 26.1,
                name: "Setting",
                field: "T000_recipe_active_diptank_2_vacB_speed_sp"
              },
              {
                id: 26.2,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_pct"
              }
            ]
          },
          {
            id: 27,
            name: "Freq (Hz)",
            children: [
              {
                id: 27.1,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_hz"
              }
            ]
          },
          {
            id: 28,
            name: "Percent",
            children: [
              {
                id: 28.1,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_pct_4"
              }
            ]
          },
          {
            id: 29,
            name: "Current",
            children: [
              {
                id: 29.1,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_amps"
              }
            ]
          }
        ]
      },      
      
      {
        id: 192,
        name: "Width",
        children: [
          {
            id: 252,
            name: "Low Tension C1",
            field: "T000_IO_Spreader-O1_DATA[02]",
          },
          {
            id: 262,
            name: "Low Tension C2",
            field: "T000_IO_Spreader-O1_DATA[12]",
          },
          {
            id: 272,
            name: "Low Tension C3",
            field: "T000_IO_Spreader-O1_DATA[22]",
          },
          {
            id: 282,
            name: "Low Tension C4",
            field: "T000_IO_Spreader-O1_DATA[32]",
          },
          {
            id: 292,
            name: "Low Tension D1",
            field: "T000_IO_Spreader-O1_DATA[52]",
          },
          {
            id: 302,
            name: "High Tension D2",
            field: "T000_IO_Spreader-O1_DATA[62]",
          },
          {
            id: 312,
            name: "High Tension D3",
            field: "T000_IO_Spreader-O1_DATA[72]",
          },
          {
            id: 322,
            name: "High Tension D4",
            field: "T000_IO_Spreader-O1_DATA[82]",
          }
        ],
      },
      {
        id: 193,
        name: "Flexer Angle",
        children: [
          {
            id: 33,
            name: "Flexer Blade A",
            field: "Program-P91_Flexer_ai_blade_A_psn",
          },
          {
            id: 34,
            name: "Flexer Blade B",
            field: "Program-P91_Flexer_ai_blade_B_psn",
          },
        ],
      },
      {
        id: 194,
        name: "Flexer Tension",
        children: [
          {
            id: 35,
            name: "Front",
            field: "Program-P29_Mini_Pull_Roll_ai_entry_tension_fb",
          },
          {
            id: 36,
            name: "Back",
            field: "Program-P29_Mini_Pull_Roll_ai_tension_fb",
          },
        ],
      },
      {
        id: 195,
        name: "Winder Condition",
        children: [
          {
            id: 37,
            name: "Tension",
            field: "Program-P31_Winder_ai_tension_fb",
          },
          {
            id: 38,
            name: "Compaction",
            field: "Program-P31_Winder_Compaction_Force",
          },
          {
            id: 39,
            name: "Unit Weight",
            field: "Program-P31_Winder_param_material_weight",
          },
        ],
      },
      {
        id: 196,
        name: "Exhaust Fan",
        children: [
          {
            id: 40,
            name: "Oven 1",
            field: "Program-P52_Oven_1_Upper_ai_exh_pct",
          },
          {
            id: 41,
            name: "Oven 2",
            field: "Program-P57_Oven_2_Upper_ai_exh_pct",
          },
          {
            id: 42,
            name: "Oven 3",
            field: "Program-P62_Oven_3_Upper_ai_exh_pct",
          },
          {
            id: 43,
            name: "Oven 4",
            field: "Program-P67_Oven_4_Upper_ai_exh_pct",
          },
          {
            id: 44,
            name: "Oven 5",
            field: "Program-P72_Oven_5_Upper_ai_exh_pct",
          },
        ],
      },
      {
        id: 197,
        name: "Upper Recirculation Fan",
        children: [
          {
            id: 45,
            name: "Oven 1",
            children: [
              { 
                id: 45.1, 
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_1_recirc_sp_upper"
              },
              { 
                id: 45.2, 
                name: "Percent",
                field: "Program-P52_Oven_1_Upper_ai_recirc_pct"
              },
              { 
                id: 45.3, 
                name: "Current",
                field: "Program-P52_Oven_1_Upper_ai_recirc_amps"
              },
            ]
          },
          {
            id: 46,
            name: "Oven 2",
            children: [
              {
                id: 46.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_2_recirc_sp_upper"
              },
              {
                id: 46.2,
                name: "Percent",
                field: "Program-P57_Oven_2_Upper_ai_recirc_pct"
              },
              {
                id: 46.3,
                name: "Current",
                field: "Program-P57_Oven_2_Upper_ai_recirc_amps"
              }
            ]
          },
          {
            id: 47,
            name: "Oven 3",
            children: [
              {
                id: 47.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_3_recirc_sp_upper"
              },
              {
                id: 47.2,
                name: "Percent",
                field: "Program-P62_Oven_3_Upper_ai_recirc_pct"
              },
              {
                id: 47.3,
                name: "Current",
                field: "Program-P62_Oven_3_Upper_ai_recirc_amps"
              }
            ]
          },
          {
            id: 48,
            name: "Oven 4",
            children: [
              {
                id: 48.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_4_recirc_sp_upper"
              },
              {
                id: 48.2,
                name: "Percent",
                field: "Program-P67_Oven_4_Upper_ai_recirc_pct"
              },
              {
                id: 48.3,
                name: "Current",
                field: "Program-P67_Oven_4_Upper_ai_recirc_amps"
              }
            ]
          },
          {
            id: 49,
            name: "Oven 5",
            children: [
              {
                id: 49.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_5_recirc_sp_upper"
              },
              {
                id: 49.2,
                name: "Percent",
                field: "Program-P72_Oven_5_Upper_ai_recirc_pct"
              },
              {
                id: 49.3,
                name: "Current",
                field: "Program-P72_Oven_5_Upper_ai_recirc_amps"
              }
            ]
          },
        ],
      },
      {
        id: 198,
        name: "Lower Recirculation Fan",
        children: [
          {
            id: 50,
            name: "Oven 1",
            children: [
              {
                id: 50.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_1_recirc_sp_lower"
              },
              {
                id: 50.2,
                name: "Percent",
                field: "Program-P51_Oven_1_Lower_ai_recirc_pct"
              },
              {
                id: 50.3,
                name: "Current",
                field: "Program-P51_Oven_1_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 51,
            name: "Oven 2",
            children: [
              {
                id: 51.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_2_recirc_sp_lower"
              },
              {
                id: 51.2,
                name: "Percent",
                field: "Program-P56_Oven_2_Lower_ai_recirc_pct"
              },
              {
                id: 51.3,
                name: "Current",
                field: "Program-P56_Oven_2_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 52,
            name: "Oven 3",
            children: [
              {
                id: 52.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_3_recirc_sp_lower"
              },
              {
                id: 52.2,
                name: "Percent",
                field: "Program-P61_Oven_3_Lower_ai_recirc_pct"
              },
              {
                id: 52.3,
                name: "Current",
                field: "Program-P61_Oven_3_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 53,
            name: "Oven 4",
            children: [
              {
                id: 53.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_4_recirc_sp_lower"
              },
              {
                id: 53.2,
                name: "Percent",
                field: "Program-P66_Oven_4_Lower_ai_recirc_pct"
              },
              {
                id: 53.3,
                name: "Current",
                field: "Program-P66_Oven_4_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 54,
            name: "Oven 5",
            children: [
              {
                id: 54.1,
                name: "Setpoint",
                field: "T000_Recipe_Active_oven_5_recirc_sp_lower"
              },
              {
                id: 54.2,
                name: "Percent",
                field: "Program-P71_Oven_5_Lower_ai_recirc_pct"
              },
              {
                id: 54.3,
                name: "Current",
                field: "Program-P71_Oven_5_Lower_ai_recirc_amps"
              }
            ]
          },
        ]
      },
      {
        id: 55,
        name: "Invidual Temperature Data",
        children: [
          {
            id: 56,
            name: "Oven 1 Upper Temperature",
            children: [
              {
                id: 57,
                field: "Program-P52_Oven_1_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 58,
                field: "Program-P52_Oven_1_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 59,
                field: "Program-P52_Oven_1_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 60,
                field: "Program-P52_Oven_1_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 61,
                field: "Program-P52_Oven_1_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 62,
                field: "Program-P52_Oven_1_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 63,
                field: "Program-P52_Oven_1_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 64,
                field: "Program-P52_Oven_1_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 65,
                field: "Program-P52_Oven_1_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 66,
                field: "Program-P52_Oven_1_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 67,
                field: "Program-P52_Oven_1_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 68,
                field: "Program-P52_Oven_1_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 69,
            name: "Oven 1 Lower Temperature",
            children: [
              {
                id: 70,
                field: "Program-P51_Oven_1_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 71,
                field: "Program-P51_Oven_1_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 72,
                field: "Program-P51_Oven_1_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 73,
                field: "Program-P51_Oven_1_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 74,
                field: "Program-P51_Oven_1_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 75,
                field: "Program-P51_Oven_1_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 76,
                field: "Program-P51_Oven_1_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 77,
                field: "Program-P51_Oven_1_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 78,
                field: "Program-P51_Oven_1_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 79,
                field: "Program-P51_Oven_1_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 80,
                field: "Program-P51_Oven_1_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 81,
                field: "Program-P51_Oven_1_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 82,
            name: "Oven 2 Upper Temperature",
            children: [
              {
                id: 83,
                field: "Program-P57_Oven_2_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 84,
                field: "Program-P57_Oven_2_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 85,
                field: "Program-P57_Oven_2_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 86,
                field: "Program-P57_Oven_2_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 87,
                field: "Program-P57_Oven_2_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 88,
                field: "Program-P57_Oven_2_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 89,
                field: "Program-P57_Oven_2_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 90,
                field: "Program-P57_Oven_2_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 91,
                field: "Program-P57_Oven_2_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 92,
                field: "Program-P57_Oven_2_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 93,
                field: "Program-P57_Oven_2_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 94,
                field: "Program-P57_Oven_2_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 95,
            name: "Oven 2 Lower Temperature",
            children: [
              {
                id: 96,
                field: "Program-P56_Oven_2_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 97,
                field: "Program-P56_Oven_2_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 98,
                field: "Program-P56_Oven_2_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 99,
                field: "Program-P56_Oven_2_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 100,
                field: "Program-P56_Oven_2_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 101,
                field: "Program-P56_Oven_2_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 102,
                field: "Program-P56_Oven_2_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 103,
                field: "Program-P56_Oven_2_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 104,
                field: "Program-P56_Oven_2_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 105,
                field: "Program-P56_Oven_2_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 106,
                field: "Program-P56_Oven_2_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 107,
                field: "Program-P56_Oven_2_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 108,
            name: "Oven 3 Upper Temperature",
            children: [
              {
                id: 109,
                field: "Program-P62_Oven_3_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 110,
                field: "Program-P62_Oven_3_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 111,
                field: "Program-P62_Oven_3_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 112,
                field: "Program-P62_Oven_3_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 113,
                field: "Program-P62_Oven_3_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 114,
                field: "Program-P62_Oven_3_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 115,
                field: "Program-P62_Oven_3_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 116,
                field: "Program-P62_Oven_3_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 117,
                field: "Program-P62_Oven_3_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 118,
                field: "Program-P62_Oven_3_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 119,
                field: "Program-P62_Oven_3_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 120,
                field: "Program-P62_Oven_3_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 121,
            name: "Oven 3 Lower Temperature",
            children: [
              {
                id: 122,
                field: "Program-P61_Oven_3_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 123,
                field: "Program-P61_Oven_3_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 124,
                field: "Program-P61_Oven_3_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 125,
                field: "Program-P61_Oven_3_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 126,
                field: "Program-P61_Oven_3_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 127,
                field: "Program-P61_Oven_3_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 128,
                field: "Program-P61_Oven_3_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 129,
                field: "Program-P61_Oven_3_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 130,
                field: "Program-P61_Oven_3_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 131,
                field: "Program-P61_Oven_3_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 132,
                field: "Program-P61_Oven_3_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 133,
                field: "Program-P61_Oven_3_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 134,
            name: "Oven 4 Upper Temperature",
            children: [
              {
                id: 135,
                field: "Program-P67_Oven_4_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 136,
                field: "Program-P67_Oven_4_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 137,
                field: "Program-P67_Oven_4_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 138,
                field: "Program-P67_Oven_4_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 139,
                field: "Program-P67_Oven_4_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 140,
                field: "Program-P67_Oven_4_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 141,
                field: "Program-P67_Oven_4_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 142,
                field: "Program-P67_Oven_4_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 143,
                field: "Program-P67_Oven_4_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 144,
                field: "Program-P67_Oven_4_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 145,
                field: "Program-P67_Oven_4_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 146,
                field: "Program-P67_Oven_4_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 147,
            name: "Oven 4 Lower Temperature",
            children: [
              {
                id: 148,
                field: "Program-P66_Oven_4_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 149,
                field: "Program-P66_Oven_4_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 150,
                field: "Program-P66_Oven_4_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 151,
                field: "Program-P66_Oven_4_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 152,
                field: "Program-P66_Oven_4_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 153,
                field: "Program-P66_Oven_4_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 154,
                field: "Program-P66_Oven_4_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 155,
                field: "Program-P66_Oven_4_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 156,
                field: "Program-P66_Oven_4_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 157,
                field: "Program-P66_Oven_4_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 158,
                field: "Program-P66_Oven_4_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 159,
                field: "Program-P66_Oven_4_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 160,
            name: "Oven 5 Upper Temperature",
            children: [
              {
                id: 161,
                field: "Program-P72_Oven_5_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 162,
                field: "Program-P72_Oven_5_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 163,
                field: "Program-P72_Oven_5_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 164,
                field: "Program-P72_Oven_5_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 165,
                field: "Program-P72_Oven_5_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 166,
                field: "Program-P72_Oven_5_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 167,
                field: "Program-P72_Oven_5_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 168,
                field: "Program-P72_Oven_5_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 169,
                field: "Program-P72_Oven_5_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 170,
                field: "Program-P72_Oven_5_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 171,
                field: "Program-P72_Oven_5_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 172,
                field: "Program-P72_Oven_5_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 173,
            name: "Oven 5 Lower Temperature",
            children: [
              {
                id: 174,
                field: "Program-P71_Oven_5_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 175,
                field: "Program-P71_Oven_5_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 176,
                field: "Program-P71_Oven_5_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 177,
                field: "Program-P71_Oven_5_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 178,
                field: "Program-P71_Oven_5_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 179,
                field: "Program-P71_Oven_5_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 180,
                field: "Program-P71_Oven_5_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 181,
                field: "Program-P71_Oven_5_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 182,
                field: "Program-P71_Oven_5_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 183,
                field: "Program-P71_Oven_5_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 184,
                field: "Program-P71_Oven_5_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 185,
                field: "Program-P71_Oven_5_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
        ],
      },
      {
        id: 201,
        name: "Winder Accumulator",
        children: [
          {
            id: 201.1,
            field: "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
            name: "Pressure",
          },
          {
            id: 201.2,
            field: "Program-P30_Winder_Accumulator_ai_acc_pstn",
            name: "Position",
          },
          {
            id: 201.3,
            field: "Program-P30_Winder_Accumulator_ai_acc_pct",
            name: "Percent",
          },
          {
            id: 201.4,
            field: "Program-P30_Winder_Accumulator_param_slowdown_sp",
            name: "Slowdown",
          }
        ]
      },
      {
        id: 203,
        name: "Letoff Accumulator",
        children: [
          {
            id: 203.1,
            field: "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
            name: "Pressure",
          },
          {
            id: 203.2,
            field: "Program-P11_Letoff_Accumulator_ai_acc_pstn",
            name: "Position",
          },
          {
            id: 203.3,
            field: "Program-P11_Letoff_Accumulator_ai_acc_pct",
            name: "Percent",
          },
          {
            id: 203.4,
            field: "Program-P11_Letoff_Accumulator_param_slowdown_sp",
            name: "Slowdown",
          }
        ]
      }
    ],
    items: [
      {
        id: 1,
        name: "Line Speed",
        field: "Program-P01_System_Line_Out_Master_Ramped_Speed",
      },
      {
        id: 2,
        name: "Stretch",        
        children: [
          {
            id: 2.1,
            name: "Total Stretch",
            field: "Program-P01_System_calc_total_stretch",
          },
          {
            id: 2.2,
            name: "Dip Zone",
            field: "Program-P21_Tension_Stand_1_calc_stretch"
          },
          {
            id: 2.3,
            name: "Ovens 1 and 2",
            field: "Program-P22_Tension_Stand_2_calc_stretch"
          },
          {
            id: 2.4,
            name: "Oven 3",
            field: "Program-P23_Tension_Stand_3_calc_stretch"
          },
          {
            id: 2.5,
            name: "Oven 4",
            field: "Program-P25_Tension_Stand_5_calc_stretch"
          },
          {
            id: 2.6,
            name: "Oven 5",
            field: "Program-P26_Tension_Stand_6_calc_stretch"
          }
        ]
      },
      {
        id: 3,
        name: "Tension",
        children: [
          {
            id: 186,
            name: "Let Off",
            field: "Program-P10_Letoff_ai_tension_fb",
          },
          {
            id: 187,
            name: "Dip Zone",
            field: "Program-P21_Tension_Stand_1_ai_tension_fb",
          },
          {
            id: 188,
            name: "Oven 1 and 2",
            field: "Program-P22_Tension_Stand_2_ai_tension_fb",
          },
          {
            id: 189,
            name: "Oven 3",
            field: "Program-P23_Tension_Stand_3_ai_tension_fb",
          },
          {
            id: 190,
            name: "Oven 4",
            field: "Program-P25_Tension_Stand_5_ai_tension_fb",
          },
          {
            id: 191,
            name: "Oven 5",
            field: "Program-P26_Tension_Stand_6_ai_tension_fb",
          },
        ],
      },
      {
        id: 4,
        name: "1dep_squeeze_roll_pressure",
        field: "Program-P81_Dip_Tank_1_ai_squeeze_prs",
      },
      {
        id: 5,
        name: "Temperatures",
        children: [
          {
            id: 6,
            name: "Oven 1 Upper",
            field: "Program-P12_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 7,
            name: "Oven 1 Lower",
            field: "Program-P11_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 8,
            name: "Oven 2 Upper",
            field: "Program-P22_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 9,
            name: "Oven 2 Lower",
            field: "Program-P21_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 10,
            name: "Oven 3 Upper",
            field: "Program-P32_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 11,
            name: "Oven 3 Lower",
            field: "Program-P31_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 12,
            name: "Oven 4 Upper",
            field: "Program-P42_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 13,
            name: "Oven 4 Lower",
            field: "Program-P41_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 14,
            name: "Oven 5 Upper",
            field: "Program-P52_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
          },
          {
            id: 15,
            name: "Oven 5 Lower",
            field: "Program-P51_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
          },
        ],
      },

      {
        id: 16,
        name: "Vacuum Extractor Dip 1",
        children: [
          {
            id: 16.1,
            name: "1dip Vacuum A",
            children: [
              {
                id: 16.2,
                name: "Setting",
                field: "P00_recipe_active_diptank_1_vacA_sp"
              },
              {
                id: 16.3,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_A"
              }
            ]
          },
          {
            id: 17,
            name: "1dip Vacuum B",
            children: [
              {
                id: 17.1,
                name: "Setting",
                field: "P00_recipe_active_diptank_1_vacB_sp"
              },
              {
                id: 17.2,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_B"
              }
            ]
          },
          {
            id: 18,
            name: "1dip Vacuum Motor A Speed",
            children: [
              {
                id: 18.1,
                name: "Setting",
                field: "P00_recipe_active_diptank_1_vacA_speed_sp"
              },
              {
                id: 18.2,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_pct"
              }
            ]
          },
          {
            id: 19,
            name: "1dip Vacuum Motor B Speed",
            children: [
              {
                id: 19.1,
                name: "Setting",
                field: "P00_recipe_active_diptank_1_vacB_speed_sp"
              },
              {
                id: 19.2,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_ebb_pct"
              }
            ]
          },
          {
            id: 20,
            name: "Freq (Hz)",
            children: [
              {
                id: 20.1,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_hz"
              }
            ]
          },
          {
            id: 21,
            name: "Percent",
            children: [
              { 
                id: 21.1,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_pct_2"
              }
            ]
          },
          {
            id: 22,
            name: "Current",
            children: [
              { 
                id: 22.1,
                name: "Actual",
                field: "Program-P81_Dip_Tank_1_ai_eba_amps"
              }
            ]
          }
        ]
      },     
      
      {
        id: 23,
        name: "Vacuum Extractor Dip 2",
        children: [
          {
            id: 23.1,
            name: "2dip Vacuum A",
            children: [
              {
                id: 23.2,
                name: "Setting",
                field: "P00_recipe_active_diptank_2_vacA_sp"
              },
              {
                id: 23.3,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_A"
              }
            ]
          },
          {
            id: 24,
            name: "2dip Vacuum B",
            children: [
              {
                id: 24.1,
                name: "Setting",
                field: "P00_recipe_active_diptank_2_vacB_sp"
              },
              {
                id: 24.2,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_B"
              }
            ]
          },
          {
            id: 25,
            name: "2dip Vacuum Motor A Speed",
            children: [
              {
                id: 25.1,
                name: "Setting",
                field: "P00_recipe_active_diptank_2_vacA_speed_sp"
              },
              {
                id: 25.2,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_eba_pct"
              }
            ]
          },
          {
            id: 26,
            name: "2dip Vacuum Motor B Speed",
            children: [
              {
                id: 26.1,
                name: "Setting",
                field: "P00_recipe_active_diptank_2_vacB_speed_sp"
              },
              {
                id: 26.2,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_pct"
              }
            ]
          },
          {
            id: 27,
            name: "Freq (Hz)",
            children: [
              {
                id: 27.1,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_hz"
              }
            ]
          },
          {
            id: 28,
            name: "Percent",
            children: [
              {
                id: 28.1,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_pct_4"
              }
            ]
          },
          {
            id: 29,
            name: "Current",
            children: [
              {
                id: 29.1,
                name: "Actual",
                field: "Program-P82_Dip_Tank_2_ai_ebb_amps"
              }
            ]
          }          
        ]
      },           
     
      {
        id: 192,
        name: "Width",
        children: [
          {
            id: 251,
            name: "Low Tension C1",
            field: "P00_io_spreader-I1_Data_11",
          },
          {
            id: 261,
            name: "Low Tension C2",
            field: "P00_io_spreader-I1_Data_31",
          },
          {
            id: 271,
            name: "Low Tension C3",
            field: "P00_io_spreader-I1_Data_51",
          },
          {
            id: 281,
            name: "Low Tension C4",
            field: "p00_io_spreader-I1_Data_71",
          },

          {
            id: 291,
            name: "Low Tension D1",
            field: "P00_io_spreader-I1_Data_111",
          },
          {
            id: 301,
            name: "High Tension D2",
            field: "P00_io_spreader-I1_Data_131",
          },
          {
            id: 311,
            name: "High Tension D3",
            field: "P00_io_spreader-I1_Data_151",
          },
          {
            id: 321,
            name: "High Tension D4",
            field: "P00_io_spreader-I1_Data_171",
          },
        ],
      },
      {
        id: 198,
        name: "Flexer Angle",
        children: [
          {
            id: 33,
            name: "Flexer Blade A",
            field: "Program-P91_Flexer_ai_blade_A_psn",
          },
          {
            id: 34,
            name: "Flexer Blade B",
            field: "Program-P91_Flexer_ai_blade_B_psn",
          },
        ],
      },
      {
        id: 193,
        name: "Flexer Tension",
        children: [
          {
            id: 35,
            name: "Front",
            field: "Program-P29_Mini_Pull_Roll_ai_flt_entry_tension_fb",
          },
          {
            id: 36,
            name: "Back",
            field: "Program-P29_Mini_Pull_Roll_ai_flt_tension_fb",
          },
        ],
      },
      {
        id: 194,
        name: "Winder Condition",
        children: [
          {
            id: 37,
            name: "Tension",
            field: "Program-P31_Winder_ai_flt_tension",
          },
          {
            id: 38,
            name: "Compaction",
            field: "Program-P31_Winder_Compaction_Force",
          },
          {
            id: 39,
            name: "Unit Weight",
            field: "Program-P31_Winder_param_material_weight",
          },
        ],
      },
      {
        id: 195,
        name: "Exhaust Fan",
        children: [
          {
            id: 40,
            name: "Oven 1",
            field: "Program-P12_Oven_1_Upper_ai_exh_pct",
          },
          {
            id: 41,
            name: "Oven 2",
            field: "Program-P22_Oven_2_Upper_ai_exh_pct",
          },
          {
            id: 42,
            name: "Oven 3",
            field: "Program-P32_Oven_3_Upper_ai_exh_pct",
          },
          {
            id: 43,
            name: "Oven 4",
            field: "Program-P42_Oven_4_Upper_ai_exh_pct",
          },
          {
            id: 44,
            name: "Oven 5",
            field: "Program-P52_Oven_5_Upper_ai_exh_pct",
          },
        ],
      },
      {
        id: 196,
        name: "Upper Recirculation Fan",
        children: [
          {
            id: 45,
            name: "Oven 1",
            children: [
              { 
                id: 45.1, 
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_1_recirc_sp_upper"
              },
              { 
                id: 45.2, 
                name: "Percent",
                field: "Program-P12_Oven_1_Upper_ai_recirc_pct"
              },
              { 
                id: 45.3, 
                name: "Current",
                field: "Program-P12_Oven_1_Upper_ai_recirc_amps"
              },
            ]
          },
          {
            id: 46,
            name: "Oven 2",
            children: [
              {
                id: 46.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_2_recirc_sp_upper"
              },
              {
                id: 46.2,
                name: "Percent",
                field: "Program-P22_Oven_2_Upper_ai_recirc_pct"
              },
              {
                id: 46.3,
                name: "Current",
                field: "Program-P22_Oven_2_Upper_ai_recirc_amps"
              }
            ]
          },
          {
            id: 47,
            name: "Oven 3",
            children: [
              {
                id: 47.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_3_recirc_sp_upper"
              },
              {
                id: 47.2,
                name: "Percent",
                field: "Program-P32_Oven_3_Upper_ai_recirc_pct"
              },
              {
                id: 47.3,
                name: "Current",
                field: "Program-P32_Oven_3_Upper_ai_recirc_amps"
              }
            ]
          },
          {
            id: 48,
            name: "Oven 4",
            children: [
              {
                id: 48.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_4_recirc_sp_upper"
              },
              {
                id: 48.2,
                name: "Percent",
                field: "Program-P42_Oven_4_Upper_ai_recirc_pct"
              },
              {
                id: 48.3,
                name: "Current",
                field: "Program-P42_Oven_4_Upper_ai_recirc_amps"
              }
            ]
          },
          {
            id: 49,
            name: "Oven 5",
            children: [
              {
                id: 49.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_5_recirc_sp_upper"
              },
              {
                id: 49.2,
                name: "Percent",
                field: "Program-P52_Oven_5_Upper_ai_recirc_pct"
              },
              {
                id: 49.3,
                name: "Current",
                field: "Program-P52_Oven_5_Upper_ai_recirc_amps"
              }
            ]
          },
        ],
      },
      {
        id: 197,
        name: "Lower Recirculation Fan",
        children: [
          {
            id: 50,
            name: "Oven 1",
            children: [
              {
                id: 50.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_1_recirc_sp_lower"
              },
              {
                id: 50.2,
                name: "Percent",
                field: "Program-P11_Oven_1_Lower_ai_recirc_pct"
              },
              {
                id: 50.3,
                name: "Current",
                field: "Program-P11_Oven_1_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 51,
            name: "Oven 2",
            children: [
              {
                id: 51.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_2_recirc_sp_lower"
              },
              {
                id: 51.2,
                name: "Percent",
                field: "Program-P21_Oven_2_Lower_ai_recirc_pct"
              },
              {
                id: 51.3,
                name: "Current",
                field: "Program-P21_Oven_2_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 52,
            name: "Oven 3",
            children: [
              {
                id: 52.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_3_recirc_sp_lower"
              },
              {
                id: 52.2,
                name: "Percent",
                field: "Program-P31_Oven_3_Lower_ai_recirc_pct"
              },
              {
                id: 52.3,
                name: "Current",
                field: "Program-P31_Oven_3_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 53,
            name: "Oven 4",
            children: [
              {
                id: 53.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_4_recirc_sp_lower"
              },
              {
                id: 53.2,
                name: "Percent",
                field: "Program-P41_Oven_4_Lower_ai_recirc_pct"
              },
              {
                id: 53.3,
                name: "Current",
                field: "Program-P41_Oven_4_Lower_ai_recirc_amps"
              }
            ]
          },
          {
            id: 54,
            name: "Oven 5",
            children: [
              {
                id: 54.1,
                name: "Setpoint",
                field: "P00_Recipe_Active_oven_5_recirc_sp_lower"
              },
              {
                id: 54.2,
                name: "Percent",
                field: "Program-P51_Oven_5_Lower_ai_recirc_pct"
              },
              {
                id: 54.3,
                name: "Current",
                field: "Program-P51_Oven_5_Lower_ai_recirc_amps"
              }
            ]
          },
        ],
      },
      {
        id: 55,
        name: "Invidual Temperature Data",
        children: [
          {
            id: 56,
            name: "Oven 1 Upper Temperature",
            children: [
              {
                id: 57,
                field: "Program-P12_Oven_1_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 58,
                field: "Program-P12_Oven_1_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 59,
                field: "Program-P12_Oven_1_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 60,
                field: "Program-P12_Oven_1_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 61,
                field: "Program-P12_Oven_1_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 62,
                field: "Program-P12_Oven_1_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 63,
                field: "Program-P12_Oven_1_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 64,
                field: "Program-P12_Oven_1_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 65,
                field: "Program-P12_Oven_1_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 66,
                field: "Program-P12_Oven_1_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 67,
                field: "Program-P12_Oven_1_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 68,
                field: "Program-P12_Oven_1_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 69,
            name: "Oven 1 Lower Temperature",
            children: [
              {
                id: 70,
                field: "Program-P11_Oven_1_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 71,
                field: "Program-P11_Oven_1_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 72,
                field: "Program-P11_Oven_1_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 73,
                field: "Program-P11_Oven_1_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 74,
                field: "Program-P11_Oven_1_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 75,
                field: "Program-P11_Oven_1_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 76,
                field: "Program-P11_Oven_1_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 77,
                field: "Program-P11_Oven_1_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 78,
                field: "Program-P11_Oven_1_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 79,
                field: "Program-P11_Oven_1_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 80,
                field: "Program-P11_Oven_1_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 81,
                field: "Program-P11_Oven_1_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 82,
            name: "Oven 2 Upper Temperature",
            children: [
              {
                id: 83,
                field: "Program-P22_Oven_2_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 84,
                field: "Program-P22_Oven_2_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 85,
                field: "Program-P22_Oven_2_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 86,
                field: "Program-P22_Oven_2_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 87,
                field: "Program-P22_Oven_2_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 88,
                field: "Program-P22_Oven_2_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 89,
                field: "Program-P22_Oven_2_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 90,
                field: "Program-P22_Oven_2_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 91,
                field: "Program-P22_Oven_2_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 92,
                field: "Program-P22_Oven_2_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 93,
                field: "Program-P22_Oven_2_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 94,
                field: "Program-P22_Oven_2_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 95,
            name: "Oven 2 Lower Temperature",
            children: [
              {
                id: 96,
                field: "Program-P21_Oven_2_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 97,
                field: "Program-P21_Oven_2_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 98,
                field: "Program-P21_Oven_2_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 99,
                field: "Program-P21_Oven_2_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 100,
                field: "Program-P21_Oven_2_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 101,
                field: "Program-P21_Oven_2_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 102,
                field: "Program-P21_Oven_2_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 103,
                field: "Program-P21_Oven_2_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 104,
                field: "Program-P21_Oven_2_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 105,
                field: "Program-P21_Oven_2_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 106,
                field: "Program-P21_Oven_2_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 107,
                field: "Program-P21_Oven_2_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 108,
            name: "Oven 3 Upper Temperature",
            children: [
              {
                id: 109,
                field: "Program-P32_Oven_3_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 110,
                field: "Program-P32_Oven_3_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 111,
                field: "Program-P32_Oven_3_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 112,
                field: "Program-P32_Oven_3_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 113,
                field: "Program-P32_Oven_3_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 114,
                field: "Program-P32_Oven_3_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 115,
                field: "Program-P32_Oven_3_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 116,
                field: "Program-P32_Oven_3_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 117,
                field: "Program-P32_Oven_3_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 118,
                field: "Program-P32_Oven_3_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 119,
                field: "Program-P32_Oven_3_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 120,
                field: "Program-P32_Oven_3_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 121,
            name: "Oven 3 Lower Temperature",
            children: [
              {
                id: 122,
                field: "Program-P31_Oven_3_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 123,
                field: "Program-P31_Oven_3_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 124,
                field: "Program-P31_Oven_3_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 125,
                field: "Program-P31_Oven_3_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 126,
                field: "Program-P31_Oven_3_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 127,
                field: "Program-P31_Oven_3_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 128,
                field: "Program-P31_Oven_3_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 129,
                field: "Program-P31_Oven_3_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 130,
                field: "Program-P31_Oven_3_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 131,
                field: "Program-P31_Oven_3_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 132,
                field: "Program-P31_Oven_3_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 133,
                field: "Program-P31_Oven_3_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 134,
            name: "Oven 4 Upper Temperature",
            children: [
              {
                id: 135,
                field: "Program-P42_Oven_4_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 136,
                field: "Program-P42_Oven_4_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 137,
                field: "Program-P42_Oven_4_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 138,
                field: "Program-P42_Oven_4_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 139,
                field: "Program-P42_Oven_4_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 140,
                field: "Program-P42_Oven_4_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 141,
                field: "Program-P42_Oven_4_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 142,
                field: "Program-P42_Oven_4_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 143,
                field: "Program-P42_Oven_4_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 144,
                field: "Program-P42_Oven_4_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 145,
                field: "Program-P42_Oven_4_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 146,
                field: "Program-P42_Oven_4_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 147,
            name: "Oven 4 Lower Temperature",
            children: [
              {
                id: 148,
                field: "Program-P41_Oven_4_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 149,
                field: "Program-P41_Oven_4_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 150,
                field: "Program-P41_Oven_4_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 151,
                field: "Program-P41_Oven_4_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 152,
                field: "Program-P41_Oven_4_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 153,
                field: "Program-P41_Oven_4_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 154,
                field: "Program-P41_Oven_4_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 155,
                field: "Program-P41_Oven_4_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 156,
                field: "Program-P41_Oven_4_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 157,
                field: "Program-P41_Oven_4_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 158,
                field: "Program-P41_Oven_4_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 159,
                field: "Program-P41_Oven_4_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },

          {
            id: 160,
            name: "Oven 5 Upper Temperature",
            children: [
              {
                id: 161,
                field: "Program-P52_Oven_5_Upper_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 162,
                field: "Program-P52_Oven_5_Upper_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 163,
                field: "Program-P52_Oven_5_Upper_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 164,
                field: "Program-P52_Oven_5_Upper_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 165,
                field: "Program-P52_Oven_5_Upper_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 166,
                field: "Program-P52_Oven_5_Upper_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 167,
                field: "Program-P52_Oven_5_Upper_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 168,
                field: "Program-P52_Oven_5_Upper_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 169,
                field: "Program-P52_Oven_5_Upper_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 170,
                field: "Program-P52_Oven_5_Upper_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 171,
                field: "Program-P52_Oven_5_Upper_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 172,
                field: "Program-P52_Oven_5_Upper_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
          {
            id: 173,
            name: "Oven 5 Lower Temperature",
            children: [
              {
                id: 174,
                field: "Program-P51_Oven_5_Lower_ai_rtd01",
                name: "Control 1",
              },
              {
                id: 175,
                field: "Program-P51_Oven_5_Lower_ai_rtd02",
                name: "Control 2",
              },
              {
                id: 176,
                field: "Program-P51_Oven_5_Lower_ai_rtd04",
                name: "Top Operator Side Monitor",
              },
              {
                id: 177,
                field: "Program-P51_Oven_5_Lower_ai_rtd05",
                name: "Top Center Monitor",
              },
              {
                id: 178,
                field: "Program-P51_Oven_5_Lower_ai_rtd06",
                name: "Top Drive Side Monitor",
              },
              {
                id: 179,
                field: "Program-P51_Oven_5_Lower_ai_rtd07",
                name: "Top Center Operator Side Monitor",
              },
              {
                id: 180,
                field: "Program-P51_Oven_5_Lower_ai_rtd08",
                name: "Top Center Drive Side Monitor",
              },
              {
                id: 181,
                field: "Program-P51_Oven_5_Lower_ai_rtd12",
                name: "Bottom Center Operator Side Monitor",
              },
              {
                id: 182,
                field: "Program-P51_Oven_5_Lower_ai_rtd13",
                name: "Bottom Center Drive Side Monitor",
              },
              {
                id: 183,
                field: "Program-P51_Oven_5_Lower_ai_rtd09",
                name: "Bottom Operator Side Monitor",
              },
              {
                id: 184,
                field: "Program-P51_Oven_5_Lower_ai_rtd10",
                name: "Bottom Center Monitor",
              },
              {
                id: 185,
                field: "Program-P51_Oven_5_Lower_ai_rtd11",
                name: "Bottom Drive Side Monitor",
              },
            ],
          },
        ],
      },
      {
        id: 200,
        name: "Winder Accumulator",
        children: [
          {
            id: 200.1,
            field: "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
            name: "Pressure",
          },
          {
            id: 200.2,
            field: "Program-P30_Winder_Accumulator_ai_acc_pstn",
            name: "Position",
          },
          {
            id: 200.3,
            field: "Program-P30_Winder_Accumulator_ai_acc_pct",
            name: "Percent",
          },
          {
            id: 200.4,
            field: "Program-P30_Winder_Accumulator_param_slowdown_sp",
            name: "Slowdown",
          }
        ]
      },
      {
        id: 202,
        name: "Letoff Accumulator",
        children: [
          {
            id: 202.1,
            field: "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
            name: "Pressure",
          },
          {
            id: 202.2,
            field: "Program-P11_Letoff_Accumulator_ai_acc_pstn",
            name: "Position",
          },
          {
            id: 202.3,
            field: "Program-P11_Letoff_Accumulator_ai_acc_pct",
            name: "Percent",
          },
          {
            id: 202.4,
            field: "Program-P11_Letoff_Accumulator_param_slowdown_sp",
            name: "Slowdown",
          }
        ]
      }
    ],
    keysArr: [],
    tag: "",
    time: "",
  }),

  async created() {
    this.setDate();
    this.onSetHeader();
    // this.onSearch();
    let reportjs = require("./js/medf030.js");
    if(!!reportjs) {
      Object.assign(this, reportjs.default);
    }
  },
  watch: {
    selectedFactory() {
      if (this.selectedFactory == 1) {
        this.onSetHeader();
      } else {
        this.onSetHeader2();
      }
      this.$refs.treeView.unselectAll();
    },
    period() {
      //this.date_from=moment(this.standard_time).add(0, 'hours').toDate();
      this.date_to = moment(this.standard_time)
        .subtract(parseInt(this.period), "hours")
        .toDate();
    },
    standard_time() {
      this.changedFromDate(this.standard_time);

      this.date_to = moment(this.standard_time)
        .subtract(parseInt(this.period), "hours")
        .toDate();
      this.changedToDate(this.date_to);
      this.date_from = moment(this.standard_time).subtract(0, "hours").toDate();
    },
  },
  async mounted() {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.67; //1366x768
      } else {
        return this.windowHeight * 0.78; //1920x18/080
      }
    },
    treeViewHeight() {
      return this.formContainerHeight - 150;
    }
  },
  methods: {
    onDblClickCell(cell) {
      // console.log(cell)
      this.tag = cell.column.datafield;
      this.time = cell.data["DATE_TIME"];
      if (this.tag != undefined && this.tag != "") {
        this.$refs.refChart.dialogIsShow = true;
      }
    },
    async onSearch() {
      let loading = this.$refs.grdFactors.getControl();
      loading.showloadelement();

      const result = await this._callProcedure("mes_sel_medf030_inquiry", [
        this.dt_to,
        this.dt_from,
        this.selectedFactory,
      ]);
      // const result = await this._callProcedure("mes_sel_medf030_inquiry", ['20220921','20220923','2',]);
      let dataArr = [];
      if (result.length > 0) {
        result.forEach((e) => {
          let valueObj = JSON.parse(e.value);
          dataArr.push(this.tagObjGen(valueObj, e.date));
        });
      }
      let timeArray = [];
      let timelimit = 8;
      switch (this.average_by) {
        case "hour":
          timelimit = 10;
          break;
        case "day":
          timelimit = 8;
          break;
        case "month":
          timelimit = 6;
          break;
        case "min":
          timelimit = 12;
          break;
        default:
          break;
      }
      dataArr.forEach((e) => {
        let dateFormat = e["DATE_TIME"];
        timeArray.push(dateFormat.substring(0, timelimit));
      });
      const uniqueDateArr = [...new Set(timeArray)];
      let temp_arr = [];
      uniqueDateArr.forEach((e) => {
        let value = dataArr.filter(
          (p) => p["DATE_TIME"].substring(0, timelimit) == e
        );
        let template_object = value[0];
        for (const key in template_object) {
          if (Object.hasOwnProperty.call(template_object, key)) {
            if (key != "DATE_TIME") {
              let avg =
                value.reduce((r, c) => r + parseFloat(c[key]), 0) /
                value.length;
              template_object[key] = this._formatNumber(avg, 2);
            }
          }
        }

        template_object["DATE_TIME"] = this.dateFormatFunc(e, this.average_by);
        temp_arr.push(template_object);
      });
      this.$refs.grdFactors.setDataSource(temp_arr);
      // console.log("temp_arr:", temp_arr)
      loading.hideloadelement();
    },
    tagObjGen(valueObj, date) {
      /* console.log("tagObjGen:", valueObj)
      console.log("date:", date) */
      let tagArr = [];
      if (this.selectedFactory == 1) {
        tagArr = [
          "Program-P01_System_Line_Out_Master_Ramped_Speed",
          "Program-P01_System_calc_total_stretch",
          "Program-P21_Tension_Stand_1_calc_stretch",
          "Program-P22_Tension_Stand_2_calc_stretch",
          "Program-P23_Tension_Stand_3_calc_stretch",
          "Program-P25_Tension_Stand_5_calc_stretch",
          "Program-P26_Tension_Stand_6_calc_stretch",
          "Program-P10_Letoff_ai_tension_fb",
          "Program-P21_Tension_Stand_1_ai_tension_fb",
          "Program-P22_Tension_Stand_2_ai_tension_fb",
          "Program-P23_Tension_Stand_3_ai_tension_fb",
          "Program-P25_Tension_Stand_5_ai_tension_fb",
          "Program-P26_Tension_Stand_6_ai_tension_fb",
          "Program-P81_Dip_Tank_1_ai_squeeze_prs",
          "Program-P12_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P11_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P22_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P21_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P32_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P31_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P42_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P41_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P52_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P51_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",

          "P00_recipe_active_diptank_1_vacA_sp",
          "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_A",
          "P00_recipe_active_diptank_1_vacB_sp",
          "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_B",
          "P00_recipe_active_diptank_1_vacA_speed_sp",
          "Program-P81_Dip_Tank_1_ai_eba_pct",
          "P00_recipe_active_diptank_1_vacB_speed_sp",
          "Program-P81_Dip_Tank_1_ai_ebb_pct",
          "Program-P81_Dip_Tank_1_ai_eba_hz",
          "Program-P81_Dip_Tank_1_ai_eba_pct_2",
          "Program-P81_Dip_Tank_1_ai_eba_amps",

          "P00_recipe_active_diptank_2_vacA_sp",
          "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_A",
          "P00_recipe_active_diptank_2_vacB_sp",
          "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_B",
          "P00_recipe_active_diptank_2_vacA_speed_sp",
          "Program-P82_Dip_Tank_2_ai_eba_pct",
          "P00_recipe_active_diptank_2_vacB_speed_sp",
          "Program-P82_Dip_Tank_2_ai_ebb_pct",
          "Program-P82_Dip_Tank_2_ai_ebb_hz",
          "Program-P82_Dip_Tank_2_ai_ebb_pct_4",
          "Program-P82_Dip_Tank_2_ai_ebb_amps",

          /* "Program-P26_Tension_Stand_6_ai_ts_speed",
          "Program-P26_Tension_Stand_6_ai_ts_amps",
          "Program-P25_Tension_Stand_5_ai_ts_speed",
          "Program-P25_Tension_Stand_5_ai_ts_amps",
          "Program-P24_Tension_Stand_4_ai_ts_speed",
          "Program-P24_Tension_Stand_4_ai_ts_amps",
          "Program-P23_Tension_Stand_3_ai_ts_speed",
          "Program-P23_Tension_Stand_3_ai_ts_amps",
          "Program-P22_Tension_Stand_2_ai_ts_speed",
          "Program-P22_Tension_Stand_2_ai_ts_amps",
          "Program-P21_Tension_Stand_1_ai_ts_speed",
          "Program-P21_Tension_Stand_1_ai_ts_amps", */

          "P00_io_spreader-I1_Data_11",
          "P00_io_spreader-I1_Data_31",
          "P00_io_spreader-I1_Data_51",
          "p00_io_spreader-I1_Data_71",
          "P00_io_spreader-I1_Data_111",
          "P00_io_spreader-I1_Data_131",
          "P00_io_spreader-I1_Data_151",
          "P00_io_spreader-I1_Data_171",          

          "Program-P91_Flexer_ai_blade_A_psn",
          "Program-P91_Flexer_ai_blade_B_psn",
          "Program-P29_Mini_Pull_Roll_ai_flt_entry_tension_fb",
          "Program-P29_Mini_Pull_Roll_ai_flt_tension_fb",
          "Program-P31_Winder_ai_flt_tension",
          "Program-P31_Winder_Compaction_Force",
          "Program-P31_Winder_param_material_weight",
          "Program-P12_Oven_1_Upper_ai_exh_pct",
          "Program-P22_Oven_2_Upper_ai_exh_pct",
          "Program-P32_Oven_3_Upper_ai_exh_pct",
          "Program-P42_Oven_4_Upper_ai_exh_pct",
          "Program-P52_Oven_5_Upper_ai_exh_pct",

          "P00_Recipe_Active_oven_1_recirc_sp_upper",
          "Program-P12_Oven_1_Upper_ai_recirc_pct",
          "Program-P12_Oven_1_Upper_ai_recirc_amps",

          "P00_Recipe_Active_oven_2_recirc_sp_upper",
          "Program-P22_Oven_2_Upper_ai_recirc_pct",
          "Program-P22_Oven_2_Upper_ai_recirc_amps",

          "P00_Recipe_Active_oven_3_recirc_sp_upper",
          "Program-P32_Oven_3_Upper_ai_recirc_pct",
          "Program-P32_Oven_3_Upper_ai_recirc_amps",

          "P00_Recipe_Active_oven_4_recirc_sp_upper",
          "Program-P42_Oven_4_Upper_ai_recirc_pct",
          "Program-P42_Oven_4_Upper_ai_recirc_amps",

          "P00_Recipe_Active_oven_5_recirc_sp_upper",
          "Program-P52_Oven_5_Upper_ai_recirc_pct",
          "Program-P52_Oven_5_Upper_ai_recirc_amps",

          "P00_Recipe_Active_oven_1_recirc_sp_lower",
          "Program-P11_Oven_1_Lower_ai_recirc_pct",
          "Program-P11_Oven_1_Lower_ai_recirc_amps",

          "P00_Recipe_Active_oven_2_recirc_sp_lower",
          "Program-P21_Oven_2_Lower_ai_recirc_pct",
          "Program-P21_Oven_2_Lower_ai_recirc_amps",

          "P00_Recipe_Active_oven_3_recirc_sp_lower",
          "Program-P31_Oven_3_Lower_ai_recirc_pct",
          "Program-P31_Oven_3_Lower_ai_recirc_amps",

          "P00_Recipe_Active_oven_4_recirc_sp_lower",
          "Program-P41_Oven_4_Lower_ai_recirc_pct",
          "Program-P41_Oven_4_Lower_ai_recirc_amps",

          "P00_Recipe_Active_oven_5_recirc_sp_lower",
          "Program-P51_Oven_5_Lower_ai_recirc_pct",
          "Program-P51_Oven_5_Lower_ai_recirc_amps",

          "Program-P12_Oven_1_Upper_ai_rtd01",
          "Program-P12_Oven_1_Upper_ai_rtd02",
          "Program-P12_Oven_1_Upper_ai_rtd04",
          "Program-P12_Oven_1_Upper_ai_rtd05",
          "Program-P12_Oven_1_Upper_ai_rtd06",
          "Program-P12_Oven_1_Upper_ai_rtd07",
          "Program-P12_Oven_1_Upper_ai_rtd08",
          "Program-P12_Oven_1_Upper_ai_rtd12",
          "Program-P12_Oven_1_Upper_ai_rtd13",
          "Program-P12_Oven_1_Upper_ai_rtd09",
          "Program-P12_Oven_1_Upper_ai_rtd10",
          "Program-P12_Oven_1_Upper_ai_rtd11",
          "Program-P11_Oven_1_Lower_ai_rtd01",
          "Program-P11_Oven_1_Lower_ai_rtd02",
          "Program-P11_Oven_1_Lower_ai_rtd04",
          "Program-P11_Oven_1_Lower_ai_rtd05",
          "Program-P11_Oven_1_Lower_ai_rtd06",
          "Program-P11_Oven_1_Lower_ai_rtd07",
          "Program-P11_Oven_1_Lower_ai_rtd08",
          "Program-P11_Oven_1_Lower_ai_rtd12",
          "Program-P11_Oven_1_Lower_ai_rtd13",
          "Program-P11_Oven_1_Lower_ai_rtd09",
          "Program-P11_Oven_1_Lower_ai_rtd10",
          "Program-P11_Oven_1_Lower_ai_rtd11",
          "Program-P22_Oven_2_Upper_ai_rtd01",
          "Program-P22_Oven_2_Upper_ai_rtd02",
          "Program-P22_Oven_2_Upper_ai_rtd04",
          "Program-P22_Oven_2_Upper_ai_rtd05",
          "Program-P22_Oven_2_Upper_ai_rtd06",
          "Program-P22_Oven_2_Upper_ai_rtd07",
          "Program-P22_Oven_2_Upper_ai_rtd08",
          "Program-P22_Oven_2_Upper_ai_rtd12",
          "Program-P22_Oven_2_Upper_ai_rtd13",
          "Program-P22_Oven_2_Upper_ai_rtd09",
          "Program-P22_Oven_2_Upper_ai_rtd10",
          "Program-P22_Oven_2_Upper_ai_rtd11",
          "Program-P21_Oven_2_Lower_ai_rtd01",
          "Program-P21_Oven_2_Lower_ai_rtd02",
          "Program-P21_Oven_2_Lower_ai_rtd04",
          "Program-P21_Oven_2_Lower_ai_rtd05",
          "Program-P21_Oven_2_Lower_ai_rtd06",
          "Program-P21_Oven_2_Lower_ai_rtd07",
          "Program-P21_Oven_2_Lower_ai_rtd08",
          "Program-P21_Oven_2_Lower_ai_rtd12",
          "Program-P21_Oven_2_Lower_ai_rtd13",
          "Program-P21_Oven_2_Lower_ai_rtd09",
          "Program-P21_Oven_2_Lower_ai_rtd10",
          "Program-P21_Oven_2_Lower_ai_rtd11",
          "Program-P32_Oven_3_Upper_ai_rtd01",
          "Program-P32_Oven_3_Upper_ai_rtd02",
          "Program-P32_Oven_3_Upper_ai_rtd04",
          "Program-P32_Oven_3_Upper_ai_rtd05",
          "Program-P32_Oven_3_Upper_ai_rtd06",
          "Program-P32_Oven_3_Upper_ai_rtd07",
          "Program-P32_Oven_3_Upper_ai_rtd08",
          "Program-P32_Oven_3_Upper_ai_rtd12",
          "Program-P32_Oven_3_Upper_ai_rtd13",
          "Program-P32_Oven_3_Upper_ai_rtd09",
          "Program-P32_Oven_3_Upper_ai_rtd10",
          "Program-P32_Oven_3_Upper_ai_rtd11",
          "Program-P31_Oven_3_Lower_ai_rtd01",
          "Program-P31_Oven_3_Lower_ai_rtd02",
          "Program-P31_Oven_3_Lower_ai_rtd04",
          "Program-P31_Oven_3_Lower_ai_rtd05",
          "Program-P31_Oven_3_Lower_ai_rtd06",
          "Program-P31_Oven_3_Lower_ai_rtd07",
          "Program-P31_Oven_3_Lower_ai_rtd08",
          "Program-P31_Oven_3_Lower_ai_rtd12",
          "Program-P31_Oven_3_Lower_ai_rtd13",
          "Program-P31_Oven_3_Lower_ai_rtd09",
          "Program-P31_Oven_3_Lower_ai_rtd10",
          "Program-P31_Oven_3_Lower_ai_rtd11",
          "Program-P42_Oven_4_Upper_ai_rtd01",
          "Program-P42_Oven_4_Upper_ai_rtd02",
          "Program-P42_Oven_4_Upper_ai_rtd04",
          "Program-P42_Oven_4_Upper_ai_rtd05",
          "Program-P42_Oven_4_Upper_ai_rtd06",
          "Program-P42_Oven_4_Upper_ai_rtd07",
          "Program-P42_Oven_4_Upper_ai_rtd08",
          "Program-P42_Oven_4_Upper_ai_rtd12",
          "Program-P42_Oven_4_Upper_ai_rtd13",
          "Program-P42_Oven_4_Upper_ai_rtd09",
          "Program-P42_Oven_4_Upper_ai_rtd10",
          "Program-P42_Oven_4_Upper_ai_rtd11",
          "Program-P41_Oven_4_Lower_ai_rtd01",
          "Program-P41_Oven_4_Lower_ai_rtd02",
          "Program-P41_Oven_4_Lower_ai_rtd04",
          "Program-P41_Oven_4_Lower_ai_rtd05",
          "Program-P41_Oven_4_Lower_ai_rtd06",
          "Program-P41_Oven_4_Lower_ai_rtd07",
          "Program-P41_Oven_4_Lower_ai_rtd08",
          "Program-P41_Oven_4_Lower_ai_rtd12",
          "Program-P41_Oven_4_Lower_ai_rtd13",
          "Program-P41_Oven_4_Lower_ai_rtd09",
          "Program-P41_Oven_4_Lower_ai_rtd10",
          "Program-P41_Oven_4_Lower_ai_rtd11",
          "Program-P52_Oven_5_Upper_ai_rtd01",
          "Program-P52_Oven_5_Upper_ai_rtd02",
          "Program-P52_Oven_5_Upper_ai_rtd04",
          "Program-P52_Oven_5_Upper_ai_rtd05",
          "Program-P52_Oven_5_Upper_ai_rtd06",
          "Program-P52_Oven_5_Upper_ai_rtd07",
          "Program-P52_Oven_5_Upper_ai_rtd08",
          "Program-P52_Oven_5_Upper_ai_rtd12",
          "Program-P52_Oven_5_Upper_ai_rtd13",
          "Program-P52_Oven_5_Upper_ai_rtd09",
          "Program-P52_Oven_5_Upper_ai_rtd10",
          "Program-P52_Oven_5_Upper_ai_rtd11",
          "Program-P51_Oven_5_Lower_ai_rtd01",
          "Program-P51_Oven_5_Lower_ai_rtd02",
          "Program-P51_Oven_5_Lower_ai_rtd04",
          "Program-P51_Oven_5_Lower_ai_rtd05",
          "Program-P51_Oven_5_Lower_ai_rtd06",
          "Program-P51_Oven_5_Lower_ai_rtd07",
          "Program-P51_Oven_5_Lower_ai_rtd08",
          "Program-P51_Oven_5_Lower_ai_rtd12",
          "Program-P51_Oven_5_Lower_ai_rtd13",
          "Program-P51_Oven_5_Lower_ai_rtd09",
          "Program-P51_Oven_5_Lower_ai_rtd10",
          "Program-P51_Oven_5_Lower_ai_rtd11",

          "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
          "Program-P30_Winder_Accumulator_ai_acc_pstn",
          "Program-P30_Winder_Accumulator_ai_acc_pct",
          "Program-P30_Winder_Accumulator_param_slowdown_sp",

          "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
          "Program-P11_Letoff_Accumulator_ai_acc_pstn",
          "Program-P11_Letoff_Accumulator_ai_acc_pct",
          "Program-P11_Letoff_Accumulator_param_slowdown_sp",
        ];
      } else {
        tagArr = [
          "Program-P01_System_Line_Out_Master_Ramped_Speed",
          "Program-P01_System_calc_total_stretch",
          "Program-P21_Tension_Stand_1_calc_stretch",
          "Program-P22_Tension_Stand_2_calc_stretch",
          "Program-P23_Tension_Stand_3_calc_stretch",
          "Program-P25_Tension_Stand_5_calc_stretch",
          "Program-P26_Tension_Stand_6_calc_stretch",
          "Program-P10_Letoff_ai_tension_fb",
          "Program-P26_Tension_Stand_6_ai_tension_fb",
          "Program-P25_Tension_Stand_5_ai_tension_fb",
          "Program-P23_Tension_Stand_3_ai_tension_fb",
          "Program-P22_Tension_Stand_2_ai_tension_fb",
          "Program-P21_Tension_Stand_1_ai_tension_fb",
          "Program-P81_Dip_Tank_1_ai_squeeze_prs",
          "Program-P52_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P51_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P57_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P56_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P62_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P61_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P67_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P66_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
          "Program-P72_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
          "Program-P71_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
          
          "T000_recipe_active_diptank_1_vacA_sp",
          "Program-P81_Dip_Tank_1_ai_vac_prs_A",
          "T000_recipe_active_diptank_1_vacB_sp",
          "Program-P81_Dip_Tank_1_ai_vac_prs_B",
          "T000_recipe_active_diptank_1_vacA_speed_sp",
          "Program-P81_Dip_Tank_1_ai_eba_pct",
          "T000_recipe_active_diptank_1_vacB_speed_sp",
          "Program-P81_Dip_Tank_1_ai_ebb_pct",
          "Program-P81_Dip_Tank_1_ai_eba_hz",
          "Program-P81_Dip_Tank_1_ai_eba_pct_2",
          "Program-P81_Dip_Tank_1_ai_eba_amps",

          "T000_recipe_active_diptank_2_vacA_sp",
          "Program-P82_Dip_Tank_2_ai_vac_prs_A",
          "T000_recipe_active_diptank_2_vacB_sp",
          "Program-P82_Dip_Tank_2_ai_vac_prs_B",
          "T000_recipe_active_diptank_2_vacA_speed_sp",
          "Program-P82_Dip_Tank_2_ai_eba_pct",
          "T000_recipe_active_diptank_2_vacB_speed_sp",
          "Program-P82_Dip_Tank_2_ai_ebb_pct",
          "Program-P82_Dip_Tank_2_ai_ebb_hz",
          "Program-P82_Dip_Tank_2_ai_ebb_pct_4",
          "Program-P82_Dip_Tank_2_ai_ebb_amps",

          // "Program-P26_Tension_Stand_6_ai_ts_speed",
          // "Program-P26_Tension_Stand_6_ai_ts_amps",
          // "Program-P25_Tension_Stand_5_ai_ts_speed",
          // "Program-P25_Tension_Stand_5_ai_ts_amps",
          // "Program-P24_Tension_Stand_4_ai_ts_speed",
          // "Program-P24_Tension_Stand_4_ai_ts_amps",
          // "Program-P23_Tension_Stand_3_ai_ts_speed",
          // "Program-P23_Tension_Stand_3_ai_ts_amps",
          // "Program-P22_Tension_Stand_2_ai_ts_speed",
          // "Program-P22_Tension_Stand_2_ai_ts_amps",
          // "Program-P21_Tension_Stand_1_ai_ts_speed",
          // "Program-P21_Tension_Stand_1_ai_ts_amps",

          "T000_IO_Spreader-O1_DATA[02]",
          "T000_IO_Spreader-O1_DATA[12]",
          "T000_IO_Spreader-O1_DATA[22]",
          "T000_IO_Spreader-O1_DATA[32]",
          "T000_IO_Spreader-O1_DATA[52]",
          "T000_IO_Spreader-O1_DATA[62]",
          "T000_IO_Spreader-O1_DATA[72]",
          "T000_IO_Spreader-O1_DATA[82]",
          
          "Program-P91_Flexer_ai_blade_A_psn",
          "Program-P91_Flexer_ai_blade_B_psn",
          "Program-P29_Mini_Pull_Roll_ai_entry_tension_fb",
          "Program-P29_Mini_Pull_Roll_ai_tension_fb",
          "Program-P31_Winder_ai_tension_fb",
          "Program-P31_Winder_Compaction_Force",
          "Program-P31_Winder_param_material_weight",
          "Program-P52_Oven_1_Upper_ai_exh_pct",
          "Program-P57_Oven_2_Upper_ai_exh_pct",
          "Program-P62_Oven_3_Upper_ai_exh_pct",
          "Program-P67_Oven_4_Upper_ai_exh_pct",
          "Program-P72_Oven_5_Upper_ai_exh_pct",

          "T000_Recipe_Active_oven_1_recirc_sp_upper",
          "Program-P52_Oven_1_Upper_ai_recirc_pct",
          "Program-P52_Oven_1_Upper_ai_recirc_amps",

          "T000_Recipe_Active_oven_2_recirc_sp_upper",
          "Program-P57_Oven_2_Upper_ai_recirc_pct",
          "Program-P57_Oven_2_Upper_ai_recirc_amps",

          "T000_Recipe_Active_oven_3_recirc_sp_upper",
          "Program-P62_Oven_3_Upper_ai_recirc_pct",
          "Program-P62_Oven_3_Upper_ai_recirc_amps",

          "T000_Recipe_Active_oven_4_recirc_sp_upper",
          "Program-P67_Oven_4_Upper_ai_recirc_pct",
          "Program-P67_Oven_4_Upper_ai_recirc_amps",

          "T000_Recipe_Active_oven_5_recirc_sp_upper",
          "Program-P72_Oven_5_Upper_ai_recirc_pct",
          "Program-P72_Oven_5_Upper_ai_recirc_amps",

          "T000_Recipe_Active_oven_1_recirc_sp_lower",
          "Program-P51_Oven_1_Lower_ai_recirc_pct",
          "Program-P51_Oven_1_Lower_ai_recirc_amps",
          
          "T000_Recipe_Active_oven_2_recirc_sp_lower",
          "Program-P56_Oven_2_Lower_ai_recirc_pct",
          "Program-P56_Oven_2_Lower_ai_recirc_amps",

          "T000_Recipe_Active_oven_3_recirc_sp_lower",
          "Program-P61_Oven_3_Lower_ai_recirc_pct",
          "Program-P61_Oven_3_Lower_ai_recirc_amps",

          "T000_Recipe_Active_oven_4_recirc_sp_lower",
          "Program-P66_Oven_4_Lower_ai_recirc_pct",
          "Program-P66_Oven_4_Lower_ai_recirc_amps",

          "T000_Recipe_Active_oven_5_recirc_sp_lower",
          "Program-P71_Oven_5_Lower_ai_recirc_pct",
          "Program-P71_Oven_5_Lower_ai_recirc_amps",

          "Program-P52_Oven_1_Upper_ai_rtd01",
          "Program-P52_Oven_1_Upper_ai_rtd02",
          "Program-P52_Oven_1_Upper_ai_rtd04",
          "Program-P52_Oven_1_Upper_ai_rtd05",
          "Program-P52_Oven_1_Upper_ai_rtd06",
          "Program-P52_Oven_1_Upper_ai_rtd07",
          "Program-P52_Oven_1_Upper_ai_rtd08",
          "Program-P52_Oven_1_Upper_ai_rtd12",
          "Program-P52_Oven_1_Upper_ai_rtd13",
          "Program-P52_Oven_1_Upper_ai_rtd09",
          "Program-P52_Oven_1_Upper_ai_rtd10",
          "Program-P52_Oven_1_Upper_ai_rtd11",
          "Program-P51_Oven_1_Lower_ai_rtd01",
          "Program-P51_Oven_1_Lower_ai_rtd02",
          "Program-P51_Oven_1_Lower_ai_rtd04",
          "Program-P51_Oven_1_Lower_ai_rtd05",
          "Program-P51_Oven_1_Lower_ai_rtd06",
          "Program-P51_Oven_1_Lower_ai_rtd07",
          "Program-P51_Oven_1_Lower_ai_rtd08",
          "Program-P51_Oven_1_Lower_ai_rtd12",
          "Program-P51_Oven_1_Lower_ai_rtd13",
          "Program-P51_Oven_1_Lower_ai_rtd09",
          "Program-P51_Oven_1_Lower_ai_rtd10",
          "Program-P51_Oven_1_Lower_ai_rtd11",
          "Program-P57_Oven_2_Upper_ai_rtd01",
          "Program-P57_Oven_2_Upper_ai_rtd02",
          "Program-P57_Oven_2_Upper_ai_rtd04",
          "Program-P57_Oven_2_Upper_ai_rtd05",
          "Program-P57_Oven_2_Upper_ai_rtd06",
          "Program-P57_Oven_2_Upper_ai_rtd07",
          "Program-P57_Oven_2_Upper_ai_rtd08",
          "Program-P57_Oven_2_Upper_ai_rtd12",
          "Program-P57_Oven_2_Upper_ai_rtd13",
          "Program-P57_Oven_2_Upper_ai_rtd09",
          "Program-P57_Oven_2_Upper_ai_rtd10",
          "Program-P57_Oven_2_Upper_ai_rtd11",
          "Program-P56_Oven_2_Lower_ai_rtd01",
          "Program-P56_Oven_2_Lower_ai_rtd02",
          "Program-P56_Oven_2_Lower_ai_rtd04",
          "Program-P56_Oven_2_Lower_ai_rtd05",
          "Program-P56_Oven_2_Lower_ai_rtd06",
          "Program-P56_Oven_2_Lower_ai_rtd07",
          "Program-P56_Oven_2_Lower_ai_rtd08",
          "Program-P56_Oven_2_Lower_ai_rtd12",
          "Program-P56_Oven_2_Lower_ai_rtd13",
          "Program-P56_Oven_2_Lower_ai_rtd09",
          "Program-P56_Oven_2_Lower_ai_rtd10",
          "Program-P56_Oven_2_Lower_ai_rtd11",
          "Program-P62_Oven_3_Upper_ai_rtd01",
          "Program-P62_Oven_3_Upper_ai_rtd02",
          "Program-P62_Oven_3_Upper_ai_rtd04",
          "Program-P62_Oven_3_Upper_ai_rtd05",
          "Program-P62_Oven_3_Upper_ai_rtd06",
          "Program-P62_Oven_3_Upper_ai_rtd07",
          "Program-P62_Oven_3_Upper_ai_rtd08",
          "Program-P62_Oven_3_Upper_ai_rtd12",
          "Program-P62_Oven_3_Upper_ai_rtd13",
          "Program-P62_Oven_3_Upper_ai_rtd09",
          "Program-P62_Oven_3_Upper_ai_rtd10",
          "Program-P62_Oven_3_Upper_ai_rtd11",
          "Program-P61_Oven_3_Lower_ai_rtd01",
          "Program-P61_Oven_3_Lower_ai_rtd02",
          "Program-P61_Oven_3_Lower_ai_rtd04",
          "Program-P61_Oven_3_Lower_ai_rtd05",
          "Program-P61_Oven_3_Lower_ai_rtd06",
          "Program-P61_Oven_3_Lower_ai_rtd07",
          "Program-P61_Oven_3_Lower_ai_rtd08",
          "Program-P61_Oven_3_Lower_ai_rtd12",
          "Program-P61_Oven_3_Lower_ai_rtd13",
          "Program-P61_Oven_3_Lower_ai_rtd09",
          "Program-P61_Oven_3_Lower_ai_rtd10",
          "Program-P61_Oven_3_Lower_ai_rtd11",
          "Program-P67_Oven_4_Upper_ai_rtd01",
          "Program-P67_Oven_4_Upper_ai_rtd02",
          "Program-P67_Oven_4_Upper_ai_rtd04",
          "Program-P67_Oven_4_Upper_ai_rtd05",
          "Program-P67_Oven_4_Upper_ai_rtd06",
          "Program-P67_Oven_4_Upper_ai_rtd07",
          "Program-P67_Oven_4_Upper_ai_rtd08",
          "Program-P67_Oven_4_Upper_ai_rtd12",
          "Program-P67_Oven_4_Upper_ai_rtd13",
          "Program-P67_Oven_4_Upper_ai_rtd09",
          "Program-P67_Oven_4_Upper_ai_rtd10",
          "Program-P67_Oven_4_Upper_ai_rtd11",
          "Program-P66_Oven_4_Lower_ai_rtd01",
          "Program-P66_Oven_4_Lower_ai_rtd02",
          "Program-P66_Oven_4_Lower_ai_rtd04",
          "Program-P66_Oven_4_Lower_ai_rtd05",
          "Program-P66_Oven_4_Lower_ai_rtd06",
          "Program-P66_Oven_4_Lower_ai_rtd07",
          "Program-P66_Oven_4_Lower_ai_rtd08",
          "Program-P66_Oven_4_Lower_ai_rtd12",
          "Program-P66_Oven_4_Lower_ai_rtd13",
          "Program-P66_Oven_4_Lower_ai_rtd09",
          "Program-P66_Oven_4_Lower_ai_rtd10",
          "Program-P66_Oven_4_Lower_ai_rtd11",
          "Program-P72_Oven_5_Upper_ai_rtd01",
          "Program-P72_Oven_5_Upper_ai_rtd02",
          "Program-P72_Oven_5_Upper_ai_rtd04",
          "Program-P72_Oven_5_Upper_ai_rtd05",
          "Program-P72_Oven_5_Upper_ai_rtd06",
          "Program-P72_Oven_5_Upper_ai_rtd07",
          "Program-P72_Oven_5_Upper_ai_rtd08",
          "Program-P72_Oven_5_Upper_ai_rtd12",
          "Program-P72_Oven_5_Upper_ai_rtd13",
          "Program-P72_Oven_5_Upper_ai_rtd09",
          "Program-P72_Oven_5_Upper_ai_rtd10",
          "Program-P72_Oven_5_Upper_ai_rtd11",
          "Program-P71_Oven_5_Lower_ai_rtd01",
          "Program-P71_Oven_5_Lower_ai_rtd02",
          "Program-P71_Oven_5_Lower_ai_rtd04",
          "Program-P71_Oven_5_Lower_ai_rtd05",
          "Program-P71_Oven_5_Lower_ai_rtd06",
          "Program-P71_Oven_5_Lower_ai_rtd07",
          "Program-P71_Oven_5_Lower_ai_rtd08",
          "Program-P71_Oven_5_Lower_ai_rtd12",
          "Program-P71_Oven_5_Lower_ai_rtd13",
          "Program-P71_Oven_5_Lower_ai_rtd09",
          "Program-P71_Oven_5_Lower_ai_rtd10",
          "Program-P71_Oven_5_Lower_ai_rtd11",

          "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
          "Program-P30_Winder_Accumulator_ai_acc_pstn",
          "Program-P30_Winder_Accumulator_ai_acc_pct",
          "Program-P30_Winder_Accumulator_param_slowdown_sp",

          "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
          "Program-P11_Letoff_Accumulator_ai_acc_pstn",
          "Program-P11_Letoff_Accumulator_ai_acc_pct",
          "Program-P11_Letoff_Accumulator_param_slowdown_sp",
        ];
      }
      let obj = {};
      //obj["DATE_TIME"]=moment(moment(date,'YYYYMMDDHHmmss').format()).format("YYYY-MM-DD HH:mm");
      obj["DATE_TIME"] = date.substring(0, date.length - 2);
      tagArr.forEach((e) => {
        /* console.log("tagArr e:", e)
        console.log("valueObj[e]:", valueObj[e]) */
        obj[e] = parseFloat(valueObj[e]);
      });
      return obj ? obj : 0;
    },
    onSetHeader2() {
      this.grid_set_data = [
        //  {  field: "",  title: this.$t(""),  width: 140,  alignment: "right",  type: "text",  group1: this.$t("기대"),},
        {
          field: "DATE_TIME",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "text",
          visible: true,
          formatFloat: 2,
          group1: this.$t("시간"),
        },
        {
          field: "item2",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: true,
          formatFloat: 2,
          group1: this.$t("거래선"),
        },
        {
          field: "item3",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: true,
          formatFloat: 2,
          group1: this.$t("roll_no"),
        },
        {
          field: "Program-P01_System_Line_Out_Master_Ramped_Speed",
          title: this.$t("npm"),
          width: 140,
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("line_speed"),
        },
        {
          field: "Program-P01_System_calc_total_stretch",
          title: this.$t("total_stretch"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P21_Tension_Stand_1_calc_stretch",
          title: this.$t("dip_zone"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P22_Tension_Stand_2_calc_stretch",
          title: this.$t("oven1_and2"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P23_Tension_Stand_3_calc_stretch",
          title: this.$t("oven3"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P25_Tension_Stand_5_calc_stretch",
          title: this.$t("oven4"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P26_Tension_Stand_6_calc_stretch",
          title: this.$t("oven6"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P10_Letoff_ai_tension_fb",
          title: this.$t("let_off"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P21_Tension_Stand_1_ai_tension_fb",
          title: this.$t("dip_zone"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P22_Tension_Stand_2_ai_tension_fb",
          title: this.$t("oven1_and2"),
          width: 140,
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P23_Tension_Stand_3_ai_tension_fb",
          title: this.$t("oven3"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P25_Tension_Stand_5_ai_tension_fb",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P26_Tension_Stand_6_ai_tension_fb",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_squeeze_prs",
          title: this.$t("1dep_squeeze_roll_pessure"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t(""),
        },
        {
          field: "Program-P52_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven1_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P51_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven1_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P57_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven2_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P56_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven2_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P62_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven3_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P61_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven3_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P67_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven4_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P66_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven4_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P72_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven5_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P71_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven5_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },

        {
          field: "T000_recipe_active_diptank_1_vacA_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum A"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_vac_prs_A",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum A"
        },

        {
          field: "T000_recipe_active_diptank_1_vacB_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum B"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_vac_prs_B",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum B"
        },

        {
          field: "T000_recipe_active_diptank_1_vacA_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor A Speed"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor A Speed"
        },

        {
          field: "T000_recipe_active_diptank_1_vacB_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor B Speed"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_ebb_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor B Speed"
        },

        {
          field: "Program-P81_Dip_Tank_1_ai_eba_hz",
          title: "Freq (Hz)",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_pct_2",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_amps",
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
        },

        {
          field: "T000_recipe_active_diptank_2_vacA_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum A"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_vac_prs_A",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum A"
        },

        {
          field: "T000_recipe_active_diptank_2_vacB_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum B"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_vac_prs_B",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum B"
        },

        {
          field: "T000_recipe_active_diptank_2_vacA_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor A Speed"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_eba_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor A Speed"
        },

        {
          field: "T000_recipe_active_diptank_2_vacB_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor B Speed"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor B Speed"
        },

        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_hz",
          title: "Freq (Hz)",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_pct_4",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_amps",
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
        },
        
        {
          field: "T000_IO_Spreader-O1_DATA[02]",
          title: this.$t("low_tension_c1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-O1_DATA[12]",
          title: this.$t("low_tension_c2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-O1_DATA[22]",
          title: this.$t("low_tension_c3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-O1_DATA[32]",
          title: this.$t("low_tension_c4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },

        {
          field: "T000_IO_Spreader-O1_DATA[52]",
          title: this.$t("low_tension_d1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-O1_DATA[62]",
          title: this.$t("high_tension_d2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-O1_DATA[72]",
          title: this.$t("high_tension_d3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-O1_DATA[82]",
          title: this.$t("high_tension_d4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        //{  field: "Program-P25_Tension_Stand_5_ai_ts_speed" ,  title: this.$t("high_tension_d5"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},
        //{  field: "Program-P26_Tension_Stand_6_ai_ts_speed" ,  title: this.$t("high_tension_d6"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},        
        //{  field: "Program-P25_Tension_Stand_5_ai_ts_amps"  ,  title: this.$t("low_tension_c5"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},
        //{  field: "Program-P26_Tension_Stand_6_ai_ts_amps"  ,  title: this.$t("low_tension_c6"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},
        {
          field: "Program-P91_Flexer_ai_blade_A_psn",
          title: this.$t("flexer_blade_a"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_angle"),
        },
        {
          field: "Program-P91_Flexer_ai_blade_B_psn",
          title: this.$t("flexer_blade_b"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_angle"),
        },
        {
          field: "Program-P29_Mini_Pull_Roll_ai_entry_tension_fb",
          title: this.$t("front"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_tension"),
        },
        {
          field: "Program-P29_Mini_Pull_Roll_ai_tension_fb",
          title: this.$t("back"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_tension"),
        },
        {
          field: "Program-P31_Winder_ai_tension_fb",
          title: this.$t("tension"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("Winder_condition"),
        },
        {
          field: "Program-P31_Winder_Compaction_Force",
          title: this.$t("conpaction"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("Winder_condition"),
        },
        {
          field: "Program-P31_Winder_param_material_weight",
          title: this.$t("unit_weight"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("Winder_condition"),
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_exh_pct",
          title: this.$t("oven1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_exh_pct",
          title: this.$t("oven2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_exh_pct",
          title: this.$t("oven3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_exh_pct",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_exh_pct",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        // upper_recirulation_fan
        {
          field: "T000_Recipe_Active_oven_1_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 1 Upper",
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 1 Upper"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 1 Upper"
        },

        {
          field: "T000_Recipe_Active_oven_2_recirc_sp_upper", // set
          title: "Setpoin",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 2 Upper"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 2 Upper"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 2 Upper"
        },

        {
          field: "T000_Recipe_Active_oven_3_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 3 Upper"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 3 Upper"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 3 Upper"
        },

        {
          field: "T000_Recipe_Active_oven_4_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 4 Upper"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 4 Upper"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 4 Upper"
        },

        {
          field: "T000_Recipe_Active_oven_5_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 5 Upper"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 5 Upper"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 5 Upper"
        },
        // #upper_recirulation_fan
        // lower_recirulation_fan
        {
          field: "T000_Recipe_Active_oven_1_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 1 Lower"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 1 Lower"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 1 Lower"
        },

        {
          field: "T000_Recipe_Active_oven_2_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 2 Lower"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_recirc_pct",
          title: this.$t("oven2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 2 Lower"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 2 Lower"
        },

        {
          field: "T000_Recipe_Active_oven_3_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 3 Lower"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 3 Lower"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 3 Lower"
        },
        
        {
          field: "T000_Recipe_Active_oven_4_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 4 Lower"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 4 Lower"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 4 Lower"
        },

        {
          field: "T000_Recipe_Active_oven_5_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 5 Lower"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 5 Lower"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 5 Lower"
        },
        // #lower_recirulation_fan
        // individual temperature data
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P52_Oven_1_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P56_Oven_2_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom"
        },
        // #individual temperature data
        // Winder Accumulator
        {
          field: "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
          title: "Pressure",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        {
          field: "Program-P30_Winder_Accumulator_ai_acc_pstn",
          title: "Position",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        {
          field: "Program-P30_Winder_Accumulator_ai_acc_pct",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        {
          field: "Program-P30_Winder_Accumulator_param_slowdown_sp",
          title: "Slowdown",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        // #Winder Accumulator
        // Leftoff Accumulator
        {
          field: "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
          title: "Pressure",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        {
          field: "Program-P11_Letoff_Accumulator_ai_acc_pstn",
          title: "Position",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        {
          field: "Program-P11_Letoff_Accumulator_ai_acc_pct",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        {
          field: "Program-P11_Letoff_Accumulator_param_slowdown_sp",
          title: "Slowdown",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        // #Leftoff Accumulator
      ];      
    },
    onSetHeader() {
      this.grid_set_data = [
        //  {  field: "",  title: this.$t(""),  width: 140,  alignment: "right",  type: "text",  group1: this.$t("기대"),},
        {
          field: "DATE_TIME",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "text",
          visible: true,
          formatFloat: 2,
          group1: this.$t("시간"),
        },
        {
          field: "item2",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: true,
          formatFloat: 2,
          group1: this.$t("거래선"),
        },
        {
          field: "item3",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: true,
          formatFloat: 2,
          group1: this.$t("roll_no"),
        },
        {
          field: "Program-P01_System_Line_Out_Master_Ramped_Speed",
          title: this.$t("npm"),
          width: 140,
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("line_speed"),
        },
        {
          field: "Program-P01_System_calc_total_stretch",
          title: this.$t("total_stretch"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P21_Tension_Stand_1_calc_stretch",
          title: this.$t("dip_zone"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P22_Tension_Stand_2_calc_stretch",
          title: this.$t("oven1_and2"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P23_Tension_Stand_3_calc_stretch",
          title: this.$t("oven3"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P25_Tension_Stand_5_calc_stretch",
          title: this.$t("oven4"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P26_Tension_Stand_6_calc_stretch",
          title: this.$t("oven6"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("stretch")
        },
        {
          field: "Program-P10_Letoff_ai_tension_fb",
          title: this.$t("let_off"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P21_Tension_Stand_1_ai_tension_fb",
          title: this.$t("dip_zone"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P22_Tension_Stand_2_ai_tension_fb",
          title: this.$t("oven1_and2"),
          width: 140,
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P23_Tension_Stand_3_ai_tension_fb",
          title: this.$t("oven3"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P25_Tension_Stand_5_ai_tension_fb",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P26_Tension_Stand_6_ai_tension_fb",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("tension"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_squeeze_prs",
          title: this.$t("1dep_squeeze_roll_pessure"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t(""),
        },
        {
          field: "Program-P12_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven1_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P11_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven1_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P22_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven2_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P21_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven2_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P32_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven3_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P31_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven3_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P42_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven4_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P41_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven4_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P52_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven5_upper"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },
        {
          field: "Program-P51_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
          title: this.$t("oven5_lower"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("temperature"),
        },

        // 1Dip
        {
          field: "P00_recipe_active_diptank_1_vacA_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum A",
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_A",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum A",
        },
        {
          field: "P00_recipe_active_diptank_1_vacB_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum B"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_B",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum B"
        },
        {
          field: "P00_recipe_active_diptank_1_vacA_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor A Speed"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor A Speed"
        },
        {
          field: "P00_recipe_active_diptank_1_vacB_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor B Speed"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_ebb_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1",
          group2: "1dip Vacuum Motor B Speed"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_hz",
          title: "Freq (Hz)",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_pct_2",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1"
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_amps",
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 1"
        },
        // #1Dip

        // 2Dip
        {
          field: "P00_recipe_active_diptank_2_vacA_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum A"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_A",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum A"
        },
        {
          field: "P00_recipe_active_diptank_2_vacB_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum B"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_B",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum B"
        },
        {
          field: "P00_recipe_active_diptank_2_vacA_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor A Speed"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_eba_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor A Speed"
        },
        {
          field: "P00_recipe_active_diptank_2_vacB_speed_sp",
          title: "Setting",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor B Speed"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_pct",
          title: "Actual",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2",
          group2: "2dip Vacuum Motor B Speed"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_hz",
          title: "Freq (Hz)",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_pct_4",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2"
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_amps",
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Vacuum Extractor Dip 2"
        },
        // #2Dip

        {
          field: "P00_io_spreader-I1_Data_11",
          title: this.$t("low_tension_c1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "P00_io_spreader-I1_Data_31",
          title: this.$t("low_tension_c2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "P00_io_spreader-I1_Data_51",
          title: this.$t("low_tension_c3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "p00_io_spreader-I1_Data_71",
          title: this.$t("low_tension_c4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },

        {
          field: "P00_io_spreader-I1_Data_111",
          title: this.$t("low_tension_d1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "P00_io_spreader-I1_Data_131",
          title: this.$t("high_tension_d2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "P00_io_spreader-I1_Data_151",
          title: this.$t("high_tension_d3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "P00_io_spreader-I1_Data_171",
          title: this.$t("high_tension_d4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        //{  field: "Program-P25_Tension_Stand_5_ai_ts_speed" ,  title: this.$t("high_tension_d5"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},
        //{  field: "Program-P26_Tension_Stand_6_ai_ts_speed" ,  title: this.$t("high_tension_d6"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},
        
        //{  field: "Program-P25_Tension_Stand_5_ai_ts_amps"  ,  title: this.$t("low_tension_c5"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},
        //{  field: "Program-P26_Tension_Stand_6_ai_ts_amps"  ,  title: this.$t("low_tension_c6"),  width: 140,  alignment: "right",  type: "number",visible:false, formatFloat:2, group1: this.$t("width"),},

        {
          field: "Program-P91_Flexer_ai_blade_A_psn",
          title: this.$t("flexer_blade_a"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_angle"),
        },
        {
          field: "Program-P91_Flexer_ai_blade_B_psn",
          title: this.$t("flexer_blade_b"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_angle"),
        },
        {
          field: "Program-P29_Mini_Pull_Roll_ai_flt_entry_tension_fb",
          title: this.$t("front"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_tension"),
        },
        {
          field: "Program-P29_Mini_Pull_Roll_ai_flt_tension_fb",
          title: this.$t("back"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("flexer_tension"),
        },
        {
          field: "Program-P31_Winder_ai_flt_tension",
          title: this.$t("tension"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("Winder_condition"),
        },
        {
          field: "Program-P31_Winder_Compaction_Force",
          title: this.$t("conpaction"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("Winder_condition"),
        },
        {
          field: "Program-P31_Winder_param_material_weight",
          title: this.$t("unit_weight"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("Winder_condition"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_exh_pct",
          title: this.$t("oven1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_exh_pct",
          title: this.$t("oven2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_exh_pct",
          title: this.$t("oven3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_exh_pct",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_exh_pct",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("exhaust_fan"),
        },
        // upper_recirulation_fan
        {
          field: "P00_Recipe_Active_oven_1_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 1 Upper",
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 1 Upper",
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 1 Upper",
        },

        {
          field: "P00_Recipe_Active_oven_2_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 2 Upper",
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 2 Upper",
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 2 Upper",
        },

        {
          field: "P00_Recipe_Active_oven_3_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 3 Upper",
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 3 Upper",
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 3 Upper",
        },

        {
          field: "P00_Recipe_Active_oven_4_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 4 Upper",
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 4 Upper",
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_recirc_amps", // Current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 4 Upper",
        },

        {
          field: "P00_Recipe_Active_oven_5_recirc_sp_upper", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 5 Upper"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 5 Upper"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_recirc_amps", // Current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
          group2: "Oven 5 Upper"
        },
        // #upper_recirulation_fan
        // lower_recirulation_fan
        {
          field: "P00_Recipe_Active_oven_1_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 1 Lower"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 1 Lower"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_recirc_amps", // Current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 1 Lower"
        },

        {
          field: "P00_Recipe_Active_oven_2_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 2 Lower"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 2 Lower"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_recirc_amps", // Current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 2 Lower"
        },

        {
          field: "P00_Recipe_Active_oven_3_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 3 Lower"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 3 Lower"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 3 Lower"
        },

        {
          field: "P00_Recipe_Active_oven_4_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 4 Lower"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 4 Lower"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 4 Lower"
        },

        {
          field: "P00_Recipe_Active_oven_5_recirc_sp_lower", // set
          title: "Setpoint",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 5 Lower"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_recirc_pct", // actual
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 5 Lower"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_recirc_amps", // current
          title: "Current",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
          group2: "Oven 5 Lower"
        },
        // #lower_recirulation_fan
        // individual temperature data ***
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature")
        },        
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd04", // top
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd05", // top center
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd06", // top drive side
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd07", // Top Center Operator Side Monitor
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd08", // Top Center Drive Side Monitor
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd12", // Bottom Center Operator Side Monitor
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd13", // Bottom Center Drive Side Monitor
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd09", // Bottom Operator Side Monitor
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd10", // Bottom Center Monitor
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd11", // Bottom Drive Side Monitor
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven2_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven3_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven4_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_upper_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd02",
          title: this.$t("control2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Top Center"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom Center"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom"
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven5_lower_temperature"),
          group2: "Bottom"
        },
        // #individual temperature data
        // Winder Accumulator
        {
          field: "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
          title: "Pressure",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        {
          field: "Program-P30_Winder_Accumulator_ai_acc_pstn",
          title: "Position",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        {
          field: "Program-P30_Winder_Accumulator_ai_acc_pct",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        {
          field: "Program-P30_Winder_Accumulator_param_slowdown_sp",
          title: "Slowdown",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Winder Accumulator",
        },
        // #Winder Accumulator
        // Leftoff Accumulator
        {
          field: "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
          title: "Pressure",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        {
          field: "Program-P11_Letoff_Accumulator_ai_acc_pstn",
          title: "Position",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        {
          field: "Program-P11_Letoff_Accumulator_ai_acc_pct",
          title: "Percent",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        {
          field: "Program-P11_Letoff_Accumulator_param_slowdown_sp",
          title: "Slowdown",
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: "Leftoff Accumulator",
        },
        // #Leftoff Accumulator
      ];
      // var valueArr = this.grid_set_data.map(function(item){ return item.field });
      // var isDuplicate = valueArr.some(function(item, idx){
      // return valueArr.indexOf(item) != idx
      // });
      // console.log(isDuplicate);
    },
    onSelectionChanged(datas) {
      this.$refs.grdFactors.setColumnsHidden(this.keysArr, true);
      let tempArr = [];
      datas.forEach((e) => {
        tempArr.push(e.field);
      });
      this.keysArr = tempArr;
      this.$refs.grdFactors.setColumnsHidden(this.keysArr, false);
      // console.log("onSelectionChanged:", datas)
      // this.selection = [...datas]
    },
    setDate() {
      this.changedFromDate(this.standard_time);
      this.date_to = moment(this.standard_time)
        .subtract(parseInt(this.period), "hours")
        .toDate();
      this.changedToDate(this.date_to);
      this.date_from = moment(this.standard_time).subtract(0, "hours").toDate();
    },
    addPeriod() {
      if (this.date_to < this.date_from) {
        this.date_to = moment(this.date_to)
          .add(parseInt(this.period), "hours")
          .toDate();
      }
    },
    minusPeriod() {
      this.date_to = moment(this.date_to)
        .subtract(parseInt(this.period), "hours")
        .toDate();
    },
    changedFromDate(obj) {
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_from = moment(obj.value).format("YYYYMMDDHHmmss");
      }

      this.dt_from = date_from;
    },
    changedToDate(obj) {
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_to = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.dt_to = date_to;
    },
    changedStandardTime(obj) {
      let standardtime = "";
      if (obj.value == undefined) {
        standardtime = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        standardtime = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.st_time = standardtime;
    },
    dateFormatFunc(dateFormat, type) {
      let year = "";
      let month = "";
      let day = "";
      let hour = "";
      let date = "";
      let min = "";
      switch (type) {
        case "min":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          day = dateFormat.substring(6, 8);
          hour = dateFormat.substring(8, 10);
          min = dateFormat.substring(10, 12);
          date = year + "-" + month + "-" + day + " " + hour + ":" + min;
          break;
        case "hour":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          day = dateFormat.substring(6, 8);
          hour = dateFormat.substring(8, 10);
          date = year + "-" + month + "-" + day + " " + hour + ":00";
          break;
        case "day":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          day = dateFormat.substring(6, 8);
          date = year + "-" + month + "-" + day;
          break;
        case "month":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          date = year + "-" + month;
          break;
        default:
          // console.log("sadsadsa")
          break;
      }
      return date;
    },
    async onReport(canvasURL, tagArr, strTags, report_path, report_name) {
      try {
        this.print(this, canvasURL, tagArr, strTags, report_path, report_name);        
      } catch (error) {
        console.log("onReport-catch exception:", error.message)
      }
    }
  },
};
</script>
