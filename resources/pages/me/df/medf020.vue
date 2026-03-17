<template>
  <GwGridLayout dense align="stretch" justify="space-between" @callBackHeight="parentHeight = $event">
    <BaseSelect
      colspan="2"
      item-value="CODE"
      item-text="NAME"
      :label="$t('value')"
      :lstData="lstFactory"
      v-model="selectedFactory"
      null
    />
    <BaseInput
      colspan="2"
      :label="$t('Refresh Time (second)')"
      v-model="reloadTime"
    />
    <GwFlexBox offset="6" colspan="2" justify="end">
      <v-btn color="primary6" icon @click="maximizeScreen">
        <v-icon>{{
          !isMaximized ? "mdi-window-maximize" : "mdi-window-restore"
        }}</v-icon>
      </v-btn>
      <BaseButton icon_type="search" btn_text="Search" @onclick="onSearch" />
    </GwFlexBox>
    <v-card colspan="12" outlined class="borderBlue d-flex flex-wrap align-start justify-space-between overflow-y-auto" :width="Math.floor(windowWidth - 24)" :height="cardHeight">
      <v-card flat tile class="d-flex flex-wrap align-stretch justify-center px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? bladeSet : bladeSet2">
          <flexer :key="idx" width="100%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? bladeSet.length : bladeSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex flex-wrap align-stretch justify-center px-1 py-2" width="60%">
        <template v-for="(item, idx) in selectedFactory == 1 ? ovenSet : ovenSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? ovenSet.length : ovenSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? letoffAccumulatorSet : letoffAccumulatorSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? letoffAccumulatorSet.length : letoffAccumulatorSet2.length" />
        </template>
      </v-card>

      <v-card flat tile class="d-flex flex-wrap align-stretch justify-space-between px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? lineControl : lineControl2">
          <flexer :key="`lineControl-${idx}`" width="100%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? lineControl.length : lineControl2.length" />
        </template>
        <template v-for="(item, idx) in selectedFactory == 1 ? winderAccumulatorSet : winderAccumulatorSet2">
          <flexer :key="`winder-${idx}`" width="100%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderAccumulatorSet.length : winderAccumulatorSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="60%">
        <v-img contain :aspect-ratio="16/9" :src="image1" width="100%" />
      </v-card>
      <v-card flat tile class="d-flex flex-wrap align-stretch justify-center px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? vaccumExtractorSet : vaccumExtractorSet2">
          <flexer :key="idx" width="100%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? vaccumExtractorSet.length : vaccumExtractorSet2.length" />
        </template>
      </v-card>

      <!-- <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? winderAccumulatorSet : winderAccumulatorSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderAccumulatorSet.length : winderAccumulatorSet2.length" />
        </template>
      </v-card> -->
      <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="100%">
        <v-img contain :src="image2" />
      </v-card>

      <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="100%">
        <template v-for="(item, idx) in selectedFactory == 1 ? flexerSet : flexerSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? flexerSet.length : flexerSet.length" />
        </template>
      </v-card>

      <v-card flat tile class="d-flex flex-wrap align-stretch justify-space-between px-1 py-2" width="100%">
        <template v-for="(item, idx) in selectedFactory == 1 ? tensionStandSet : tensionStandSet2">
          <flexer :key="idx" width="13.5%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? tensionStandSet.length : tensionStandSet2.length" />
        </template>
      </v-card>

      <v-card flat tile class="d-flex flex-wrap align-stretch justify-space-between px-1 py-2" width="100%">
        <template v-for="(item, idx) in selectedFactory == 1 ? newWinderSet : newWinderSet">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? newWinderSet.length : newWinderSet.length" />
        </template>
      </v-card>

      <!-- <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? winderSet : winderSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderSet.length : winderSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex flex-wrap align-stretch justify-center px-1 py-2" width="60%">
        <template v-for="(item, idx) in selectedFactory == 1 ? flexerSet : flexerSet2">
          <flexer :key="idx" width="30%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? flexerSet.length : flexerSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? letoffSet : letoffSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? letoffSet.length : letoffSet2.length" />
        </template>
      </v-card>

      <v-card flat tile class="d-flex flex-wrap align-stretch justify-center px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? winderDriveRollSet : winderDriveRollSet2">
          <flexer :key="idx" width="100%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderDriveRollSet.length : winderDriveRollSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex flex-wrap align-stretch justify-center px-1 py-2" width="60%">
        <template v-for="(item, idx) in selectedFactory == 1 ? tensionStandSet : tensionStandSet2">
          <flexer :key="idx" width="23%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? tensionStandSet.length : tensionStandSet2.length" />
        </template>
      </v-card>
      <v-card flat tile class="d-flex align-stretch justify-space-between px-1 py-2" width="20%">
        <template v-for="(item, idx) in selectedFactory == 1 ? letoffFeedRollSet : letoffFeedRollSet2">
          <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? letoffFeedRollSet.length : letoffFeedRollSet2.length" />
        </template>
      </v-card> -->

      <!-- <v-sheet tile width="100%">
        <GwGridLayout child dense colsPerRow="1" align="stretch" justify="space-between" :containerHeight="Math.ceil(cardHeight - 10)" containerClass="px-1 py-0">
          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? bladeSet : bladeSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? bladeSet.length : bladeSet2.length" />
            </template>
          </GwFlexBox>
          <GwFlexBox colspan="7" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? ovenSet : ovenSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? ovenSet.length : ovenSet2.length" />
            </template>
          </GwFlexBox>
          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? letoffAccumulatorSet : letoffAccumulatorSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? letoffAccumulatorSet.length : letoffAccumulatorSet2.length" />
            </template>
          </GwFlexBox>

          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? lineControl : lineControl2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? lineControl.length : lineControl2.length" />
            </template>
          </GwFlexBox>
          <v-card colspan="7" flat class="d-flex align-center justify-center mx-auto" width="100%" height="100%">
            <v-img contain :aspect-ratio="16/9" :src="image1" width="60%" />
          </v-card>
          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="false">
            <template v-for="(item, idx) in selectedFactory == 1 ? vaccumExtractorSet : vaccumExtractorSet2">
              <flexer :key="idx" width="100%" height="50%" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? vaccumExtractorSet.length : vaccumExtractorSet2.length" />
            </template>
          </GwFlexBox>

          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? winderAccumulatorSet : winderAccumulatorSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderAccumulatorSet.length : winderAccumulatorSet2.length" />
            </template>
          </GwFlexBox>
          <v-card colspan="9" flat class="d-flex align-center justify-center mx-auto" width="95%" height="100%">
            <v-img contain :src="image2" />
          </v-card>
          <div colspan="1"></div>

          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? winderSet : winderSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderSet.length : winderSet2.length" />
            </template>
          </GwFlexBox>
          <GwFlexBox colspan="8" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? flexerSet : flexerSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? flexerSet.length : flexerSet2.length" />
            </template>
          </GwFlexBox>
          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? letoffSet : letoffSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? letoffSet.length : letoffSet2.length" />
            </template>
          </GwFlexBox>

          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? winderDriveRollSet : winderDriveRollSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? winderDriveRollSet.length : winderDriveRollSet2.length" />
            </template>
          </GwFlexBox>
          <GwFlexBox colspan="8" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? tensionStandSet : tensionStandSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? tensionStandSet.length : tensionStandSet2.length" />
            </template>
          </GwFlexBox>
          <GwFlexBox colspan="2" justify="center" height="100%" :noWrap="true">
            <template v-for="(item, idx) in selectedFactory == 1 ? letoffFeedRollSet : letoffFeedRollSet2">
              <flexer :key="idx" :flexerArr="item.flexerObj" :flexerTitle="item.flexerTitle" :flexerLength="selectedFactory == 1 ? letoffFeedRollSet.length : letoffFeedRollSet2.length" />
            </template>
          </GwFlexBox>
        </GwGridLayout>
      </v-sheet> -->
    </v-card>
  </GwGridLayout>
</template>

<script>
import flexer from "@/components/part/me/df/medf_flexer";
export default {
  layout: "default",
  middleware: "user",

  components: {
    flexer: flexer
  },

  data: () => ({
    parentHeight: 0,
    image1: require("@/assets/images/otmmnt/dfm1.JPG"),
    image2: require("@/assets/images/otmmnt/dfm4_4.gif"),
    running: require("@/assets/images/otmmnt/running.gif"),
    stopped: require("@/assets/images/otmmnt/stopped.jpg"),
    fanMap: [
      ["", "", "OFF", "", "", "", "OFF", "OFF", ""],
      ["", "OFF", "", "", "OFF", "", "", "", ""],
      ["", "", "", "", "", "", "", "", ""],
      ["", "OFF", "OFF", "", "OFF", "", "OFF", "OFF", ""],
      ["", "", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", "", ""],
      ["", "OFF", "OFF", "", "OFF", "", "OFF", "OFF", ""],
    ],
    isRunning: true,
    ovenSet: [
      {
        flexerTitle: "Oven 5",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P52_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_5_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P51_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_5_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Oven 4",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P42_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_4_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P41_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_4_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Oven 3",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P32_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_3_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P31_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_3_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Ovens 2",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P22_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_2_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P21_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_2_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Ovens 1",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P12_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_1_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P11_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "P00_Recipe_Active_oven_1_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    winderAccumulatorSet: [
      {
        flexerTitle: "Winder Accumulator",
        flexerObj: [
          {
            title: "Pressure",
            uom: "psi",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Position",
            uom: "mm",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_ai_acc_pstn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Percent",
            uom: "%",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_ai_acc_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Slowdown",
            uom: "mm",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_param_slowdown_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    bladeSet: [
      {
        flexerTitle: "Blade A",
        flexerObj: [
          {
            title: "Position",
            uom: "Deg",
            value: "",
            tagvalue: "Program-P91_Flexer_ai_blade_A_psn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "Deg",
            value: "",
            tagvalue: "P00_recipe_active_flex_a_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Blade B",
        flexerObj: [
          {
            title: "Position",
            uom: "Deg",
            value: "",
            tagvalue: "Program-P91_Flexer_ai_blade_B_psn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "Deg",
            value: "",
            tagvalue: "P00_recipe_active_flex_b_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    letoffAccumulatorSet: [
      {
        flexerTitle: "Letoff Accumulator",
        flexerObj: [
          {
            title: "Pressure",
            uom: "psi",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Position",
            uom: "mm",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_ai_acc_pstn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Percent",
            uom: "%",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_ai_acc_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Slowdown",
            uom: "mm",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_param_slowdown_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    vaccumExtractorSet: [
      {
        flexerTitle: "Vaccum Extractor 1",
        flexerObj: [
          {
            title: "Vaccum A",
            uom: "wc",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_A",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed A",
            uom: "%",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_eba_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Vaccum B",
            uom: "wc",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_B",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed B",
            uom: "%",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_ebb_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Vaccum Extractor 2",
        flexerObj: [
          {
            title: "Vaccum A",
            uom: "wc",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_A",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed A",
            uom: "%",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_eba_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Vaccum B",
            uom: "wc",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_B",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed B",
            uom: "%",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_ebb_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    winderSet: [
      {
        flexerTitle: "Winder",
        flexerObj: [
          {
            title: "Diameter",
            uom: "mm",
            value: "",
            tagvalue: "Program-P31_Winder_ai_spindle_pstn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Length",
            uom: "m",
            value: "",
            tagvalue: "Program-P31_Winder_meters_this_roll",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P31_Winder_ai_flt_tension",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Torque",
            uom: "%",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wdr_torque_flt",
            txtcolor: "black",
            bgcolor: "white",
          },
        ]
      }
    ],
    flexerSet: [      
      {
        flexerTitle: "Mini Pull Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Oven 5",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_ts6_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "p00_recipe_active_ts6_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Oven 4",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_ts5_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "p00_recipe_active_ts5_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Oven 3",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_ts3_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "p00_recipe_active_ts3_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Ovens 1 and 2",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_ts2_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "p00_recipe_active_ts2_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Dip Zone",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_ts1_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "p00_recipe_active_ts1_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
    ],
    letoffSet: [
      {
        flexerTitle: "Letoff",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P10_Letoff_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_lfr_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Length",
            uom: "m",
            value: "",
            tagvalue: "Program-P10_Letoff_lof_length_this_roll",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    winderDriveRollSet: [
      {
        flexerTitle: "Winder Drive Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wdr_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wdr_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Winder Drive Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wfr_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wfr_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    tensionStandSet: [
      {
        flexerTitle: "Flexer Zone",
        flexerObj: [
          {
            title: "Entry",
            uom: "daN",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_flt_entry_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Exit",
            uom: "daN",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_flt_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "p00_recipe_active_mpr_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 6",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 5",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 4",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P24_Tension_Stand_4_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P24_Tension_Stand_4_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 3",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 2",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 1",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    letoffFeedRollSet: [
      {
        flexerTitle: "Letoff Feed Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P10_Letoff_ai_lfr_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P10_Letoff_ai_lfr_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    lineControl: [
      {
        flexerTitle: "Line Control",
        flexerObj: [
          {
            title: "Line Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P01_System_Line_Out_Master_Ramped_Speed",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Total Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P01_System_calc_total_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 2
          },
          {
            title: "Setpoint",
            uom: "mpm",
            value: "",
            tagvalue: "p00_recipe_active_line_speed_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Slowdown",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P01_System_param_slowdown_speed",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Jog Speed",
            uom: "mpm",
            value: "",
            tagvalue: "p00_param_master_fwd_jog_speed",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    ovenSet2: [
      {
        flexerTitle: "Oven 5",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P72_Oven_5_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_5_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P71_Oven_5_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_5_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Oven 4",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P67_Oven_4_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_4_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P66_Oven_4_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_4_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Oven 3",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P62_Oven_3_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_3_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P61_Oven_3_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_3_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Ovens 2",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P57_Oven_2_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_2_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P56_Oven_2_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_2_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Ovens 1",
        flexerObj: [
          {
            title: "Upper",
            uom: "C",
            value: "",
            tagvalue: "Program-P52_Oven_1_Upper_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_1_temp_ctrl_sp_upper",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Lower",
            uom: "C",
            value: "",
            tagvalue: "Program-P51_Oven_1_Lower_PIDE_temp_pid_ctrl_pv",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "C",
            value: "",
            tagvalue: "T000_Recipe_Active_oven_1_temp_ctrl_sp_lower",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    winderAccumulatorSet2: [
      {
        flexerTitle: "Winder Accumulator",
        flexerObj: [
          {
            title: "Pressure",
            uom: "psi",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_ai_hydraulic_prs",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Position",
            uom: "mm",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_ai_acc_pstn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Percent",
            uom: "%",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_ai_acc_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Slowdown",
            uom: "mm",
            value: "",
            tagvalue: "Program-P30_Winder_Accumulator_param_slowdown_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    bladeSet2: [
      {
        flexerTitle: "Blade A",
        flexerObj: [
          {
            title: "Position",
            uom: "Deg",
            value: "",
            tagvalue: "Program-P91_Flexer_ai_blade_A_psn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "Deg",
            value: "",
            tagvalue: "T000_recipe_active_flex_a_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Blade B",
        flexerObj: [
          {
            title: "Position",
            uom: "Deg",
            value: "",
            tagvalue: "Program-P91_Flexer_ai_blade_B_psn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "Deg",
            value: "",
            tagvalue: "T000_recipe_active_flex_b_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    letoffAccumulatorSet2: [
      {
        flexerTitle: "Letoff Accumulator",
        flexerObj: [
          {
            title: "Pressure",
            uom: "psi",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_ai_hydraulic_prs",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Position",
            uom: "mm",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_ai_acc_pstn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Percent",
            uom: "%",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_ai_acc_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Slowdown",
            uom: "mm",
            value: "",
            tagvalue: "Program-P11_Letoff_Accumulator_param_slowdown_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    vaccumExtractorSet2: [
      {
        flexerTitle: "Vaccum Extractor 1",
        flexerObj: [
          {
            title: "Vaccum A",
            uom: "wc",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_vac_prs_A",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed A",
            uom: "%",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_eba_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Vaccum B",
            uom: "wc",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_vac_prs_B",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed B",
            uom: "%",
            value: "",
            tagvalue: "Program-P81_Dip_Tank_1_ai_ebb_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Vaccum Extractor 2",
        flexerObj: [
          {
            title: "Vaccum A",
            uom: "wc",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_vac_prs_A",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed A",
            uom: "%",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_eba_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Vaccum B",
            uom: "wc",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_vac_prs_B",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Speed B",
            uom: "%",
            value: "",
            tagvalue: "Program-P82_Dip_Tank_2_ai_ebb_pct",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    winderSet2: [
      {
        flexerTitle: "Winder",
        flexerObj: [
          {
            title: "Diameter",
            uom: "mm",
            value: "",
            tagvalue: "Program-P31_Winder_ai_spindle_pstn",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Length",
            uom: "m",
            value: "",
            tagvalue: "Program-P31_Winder_meters_this_roll",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P31_Winder_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Torque",
            uom: "%",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wdr_torque_flt",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    flexerSet2: [
      {
        flexerTitle: "Mini Pull Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Oven 5",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_ts6_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "T000_recipe_active_ts6_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Oven 4",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_ts5_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "T000_recipe_active_ts5_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Oven 3",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_ts3_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "T000_recipe_active_ts3_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Ovens 1 and 2",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_ts2_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "T000_recipe_active_ts2_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
      {
        flexerTitle: "Dip Zone",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_ts1_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_calc_stretch",
            txtcolor: "black",
            bgcolor: "white",
            precision: 3
          },
          {
            title: "Setpoint",
            uom: "%",
            value: "",
            tagvalue: "T000_recipe_active_ts1_stretch_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
            precision: 4
          },
        ],
      },
    ],
    letoffSet2: [
      {
        flexerTitle: "Letoff",
        flexerObj: [
          {
            title: "Tension",
            uom: "daN",
            value: "",
            tagvalue: "Program-P10_Letoff_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_lfr_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Length",
            uom: "m",
            value: "",
            tagvalue: "Program-P10_Letoff_lof_length_this_roll",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    winderDriveRollSet2: [
      {
        flexerTitle: "Winder Drive Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wdr_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wdr_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Winder Drive Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wfr_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P31_Winder_ai_wfr_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    tensionStandSet2: [
      {
        flexerTitle: "Flexer Zone",
        flexerObj: [
          {
            title: "Entry",
            uom: "daN",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_entry_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Exit",
            uom: "daN",
            value: "",
            tagvalue: "Program-P29_Mini_Pull_Roll_ai_tension_fb",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "daN",
            value: "",
            tagvalue: "T000_recipe_active_mpr_tension_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 6",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P26_Tension_Stand_6_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 5",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P25_Tension_Stand_5_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 4",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P24_Tension_Stand_4_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P24_Tension_Stand_4_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 3",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P23_Tension_Stand_3_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 2",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P22_Tension_Stand_2_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
      {
        flexerTitle: "Tension Stand 1",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_ai_ts_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P21_Tension_Stand_1_ai_ts_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    letoffFeedRollSet2: [
      {
        flexerTitle: "Letoff Feed Roll",
        flexerObj: [
          {
            title: "Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P10_Letoff_ai_lfr_speed",
            txtcolor: "black",
            bgcolor: "white",
            precision: 1
          },
          {
            title: "Current",
            uom: "amps",
            value: "",
            tagvalue: "Program-P10_Letoff_ai_lfr_amps",
            txtcolor: "black",
            bgcolor: "white",
          },
        ],
      },
    ],
    lineControl2: [
      {
        flexerTitle: "Line Control",
        flexerObj: [
          {
            title: "Line Speed",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P01_System_Line_Out_Master_Ramped_Speed",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Total Stretch",
            uom: "%",
            value: "",
            tagvalue: "Program-P01_System_calc_total_stretch",
            txtcolor: "black",
            bgcolor: "white",
          },
          {
            title: "Setpoint",
            uom: "mpm",
            value: "",
            tagvalue: "T000_recipe_active_line_speed_sp",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Slowdown",
            uom: "mpm",
            value: "",
            tagvalue: "Program-P01_System_param_slowdown_speed",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
          {
            title: "Jog Speed",
            uom: "mpm",
            value: "",
            tagvalue: "T000_param_master_fwd_jog_speed",
            txtcolor: "black",
            bgcolor: "#14edec",
          },
        ],
      },
    ],
    lineControlList: [
      { name: "Stop Pushbutton Warning Active", color: "#d2d1d0" },
      { name: "Not in Run Mode", color: "#d2d1d0" },
      { name: "Letoff Accumulator Pump Off", color: "#d2d1d0" },
      { name: "Letoff Accumulator Slow Down", color: "#d2d1d0" },
      { name: "Winder Accumulator Pump Off", color: "#d2d1d0" },
      { name: "Winder Accumulator Slow Down", color: "#d2d1d0" },
      { name: "Nip Mode Reset Required", color: "#d2d1d0" },
    ],
    reloadTime: 20,
    lstFactory: [
      { NAME: "Factory #1", CODE: 1 },
      { NAME: "Factory #2", CODE: 2 },
    ],
    selectedFactory: 1,
    isMaximized: false,
    interval: null,
    childrenLayoutHeight: 0,
    newWinderSet: [],
    newWinderSet2: []
  }),

  async created() {
    this.onSearch();
    this.newWinderSet = [...this.winderSet, ...this.winderDriveRollSet, ...this.letoffSet, ...this.letoffFeedRollSet];
    this.newWinderSet2 = [...this.winderSet2, ...this.winderDriveRollSet2, ...this.letoffSet2, ...this.letoffFeedRollSet2]
  },
  beforeDestroy() {
    clearInterval(this.interval);
  },
  async mounted() {
    this.autoRefresh();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cardHeight() {
      return this._calculateHeight(this.parentHeight, 90);
    },
    isHDDesktop() {
      return this.windowHeight > 768 ? true : false
    }
  },
  watch: {
    reloadTime() {
      clearInterval(this.interval);
      if (this.reloadTime < 20) {
        this.showNotification(
          "warning",
          "The refresh time can not be under 20 seconds",
          "",
          5000
        );
        this.reloadTime = 20;
      }
      this.autoRefresh();
    },
    selectedFactory() {
      clearInterval(this.interval);
      this.onSearch();
      // this.autoRefresh();
    },
  },
  methods: {
    maximizeScreen() {
      this.isMaximized = !this.isMaximized;
      if (this.isMaximized) {
        this.$nuxt.$emit("changeLayout", "monitoring");
      } else {
        this.$nuxt.$emit("changeLayout", "default");
      }
    },
    async onSearch() {
      const result = await this._callProcedure("mes_sel_medf040_monitoring", [
        this.selectedFactory,
      ]);
      //  console.log(JSON.parse(result[0].VALUE))
      //  console.log(this.dataSet)
      let dataObj = JSON.parse(result[0].VALUE);
      if (this.selectedFactory == 1) {
        this.onSetDataFunc(this.lineControl, dataObj);
        this.onSetDataFunc(this.ovenSet, dataObj, 0);
        this.onSetDataFunc(this.winderAccumulatorSet, dataObj, 0);
        this.onSetDataFunc(this.bladeSet, dataObj, 0);
        this.onSetDataFunc(this.letoffAccumulatorSet, dataObj, 0);
        this.onSetDataFunc(this.vaccumExtractorSet, dataObj, 0);
        this.onSetDataFunc(this.winderSet, dataObj, 0);
        this.onSetDataFunc(this.flexerSet, dataObj, 0);
        this.onSetDataFunc(this.letoffSet, dataObj, 0);
        this.onSetDataFunc(this.winderDriveRollSet, dataObj, 0);
        this.onSetDataFunc(this.tensionStandSet, dataObj, 0);
        this.onSetDataFunc(this.letoffFeedRollSet, dataObj, 0);
      } else {
        this.onSetDataFunc(this.lineControl2, dataObj);
        this.onSetDataFunc(this.ovenSet2, dataObj, 0);
        this.onSetDataFunc(this.winderAccumulatorSet2, dataObj, 0);
        this.onSetDataFunc(this.bladeSet2, dataObj, 0);
        this.onSetDataFunc(this.letoffAccumulatorSet2, dataObj, 0);
        this.onSetDataFunc(this.vaccumExtractorSet2, dataObj, 0);
        this.onSetDataFunc(this.winderSet2, dataObj, 0);
        this.onSetDataFunc(this.flexerSet2, dataObj, 0);
        this.onSetDataFunc(this.letoffSet2, dataObj, 0);
        this.onSetDataFunc(this.winderDriveRollSet2, dataObj, 0);
        this.onSetDataFunc(this.tensionStandSet2, dataObj, 0);
        this.onSetDataFunc(this.letoffFeedRollSet2, dataObj, 0);
      }
      // await this.wait(this.reloadTime*1000)
      // this.onSearch()
    },
    onSetDataFunc(data, dataObj, precision = 1) {
      // console.log("onSetDataFunc!", data)
      data.forEach((e) => {
        e.flexerObj.forEach((_e) => {
          if (_e.value !== "" && _e.value !== this._formatNumber(parseFloat(dataObj[_e.tagvalue]), (precision))) {
            if(dataObj[_e.tagvalue] == 0) {
              if(_e.precision) {
                _e.value = parseFloat(dataObj[_e.tagvalue]).toPrecision(_e.precision)
              } else {
                _e.value = parseFloat(dataObj[_e.tagvalue]);
              }
            } else {
              if(_e.title === "Stretch" || _e.title === "Total Stretch" || _e.title === "Speed") {
                _e.value = parseFloat(dataObj[_e.tagvalue]).toFixed(_e.precision ? _e.precision : precision);
              } else {
                _e.value = this._formatNumber(parseFloat(dataObj[_e.tagvalue]), precision);
              }              
            }            
            _e.txtcolor = "red";
          } else {
            if(dataObj[_e.tagvalue] == 0) {
              if(_e.precision) {
                _e.value = parseFloat(dataObj[_e.tagvalue]).toPrecision(_e.precision)
              } else {
                _e.value = parseFloat(dataObj[_e.tagvalue]);
              }
            } else {
              if(_e.title === "Stretch" || _e.title === "Total Stretch" || _e.title === "Speed") {
                _e.value = parseFloat(dataObj[_e.tagvalue]).toFixed(_e.precision ? _e.precision : precision);
              } else {
                _e.value = this._formatNumber(dataObj[_e.tagvalue], precision);
              }
            }
            _e.txtcolor = "black";
          }
        });
      });
    },
    /* onSetDataFunc2(data, dataObj) {
      data.forEach((e) => {
        if (
          e.value != "" &&
          e.value != this._formatNumber(parseFloat(dataObj[e.tagvalue]), 1)
        ) {
          e.value = this._formatNumber(parseFloat(dataObj[e.tagvalue]), 1);
          e.txtcolor = "red";
        } else {
          e.value = this._formatNumber(parseFloat(dataObj[e.tagvalue]), 1);
          e.txtcolor = "black";
        }
      });
    }, */
    autoRefresh() {
      this.interval = setInterval(() => {
        this.onSearch();
      }, this.reloadTime * 1000);
    }
  }
};
</script>
<style scoped>
.bg {
  background: url("@/assets/images/otmmnt/dfm1.JPG") no-repeat center center;
}
</style>
