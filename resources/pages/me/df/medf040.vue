<template>
  <GwGridLayout dense>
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
    <v-card colspan="12" class="borderBlue" outlined :height="cardHeight">
      <GwGridLayout
        child
        dense
        colsPerRow="1"
        align="stretch"
        justify="center"
        containerClass="px-1 pb-0 overflow-y-overlay"
        :containerHeight="Math.ceil(cardHeight - 10)"
        @callBackHeight="childrenLayoutHeight = $event"
      >
        <GwFlexBox colspan="12">
          <template v-for="(item, idx) in selectedFactory == 1? dataSetUpper : dataSetUpper2">
            <oventemp
              :key="idx"
              :ovenObj="item.ovenValue"
              :ovenTitle="item.ovenTitle"
              :width="`${Math.ceil(100 / (selectedFactory == 1 ? dataSetUpper.length : dataSetUpper2.length)) - 1}%`"
              :height="isHDDesktop ? _calculateHeight(childrenLayoutHeight, 31) : _calculateHeight(childrenLayoutHeight, 28)"
            />
          </template>
        </GwFlexBox>
        <GwFlexBox colspan="12">
          <template v-for="(item, idx) in selectedFactory == 1 ? dataSetLower : dataSetLower2">
            <oventemp
              :key="idx"
              :ovenObj="item.ovenValue"
              :ovenTitle="item.ovenTitle"
              :width="`${Math.ceil(100 / (selectedFactory == 1 ? dataSetLower.length : dataSetLower2.length)) - 1}%`"
              :height="isHDDesktop ? _calculateHeight(childrenLayoutHeight, 31) : _calculateHeight(childrenLayoutHeight, 28)"
            />
          </template>
        </GwFlexBox>
        <v-sheet
          colspan="12"
          v-if="selectedFactory == 1 ? dataSetUpper.length : dataSetUpper2.length || selectedFactory == 1 ? dataSetLower.length : dataSetLower2.length"
          tile
          color="transparent"
          class="d-flex flex-wrap align-start justify-center"
          width="100%"
        >
          <template
            v-for="(item, idx) in selectedFactory == 1 ? flexerSet : flexerSet2"
          >
            <flexer
              :key="idx"
              :flexerArr="item.flexerObj"
              :flexerTitle="item.flexerTitle"
              :width="`${isHDDesktop ? (Math.ceil(100 / flexerSetLength) - 0.3) : 19}%`"              
              :height="isHDDesktop ? _calculateHeight(childrenLayoutHeight, 23) : _calculateHeight(childrenLayoutHeight, 32)"
            />
            <!-- :width="`${Math.ceil(100 / flexerSetLength) - 0.5}%`" -->
          </template>
        </v-sheet>
      </GwGridLayout>
    </v-card>
  </GwGridLayout>
</template>

<script>
import oven_temp from "@/components/part/me/df/medf_oven_temperature";
import flexer from "@/components/part/me/df/medf_flexer";
export default {
  layout: "default",
  middleware: "user",

  components: {
    oventemp: oven_temp,
    flexer: flexer,
  },

  data: () => ({
    dataSetUpper: [
      {
        ovenTitle: "Oven 1 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P12_Oven_1_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P12_Oven_1_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P12_Oven_1_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P12_Oven_1_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P12_Oven_1_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P12_Oven_1_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P12_Oven_1_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P12_Oven_1_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P12_Oven_1_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P12_Oven_1_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P12_Oven_1_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P12_Oven_1_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 2 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P22_Oven_2_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P22_Oven_2_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P22_Oven_2_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P22_Oven_2_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P22_Oven_2_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P22_Oven_2_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P22_Oven_2_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P22_Oven_2_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P22_Oven_2_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P22_Oven_2_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P22_Oven_2_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P22_Oven_2_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 3 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P32_Oven_3_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P32_Oven_3_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P32_Oven_3_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P32_Oven_3_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P32_Oven_3_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P32_Oven_3_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P32_Oven_3_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P32_Oven_3_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P32_Oven_3_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P32_Oven_3_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P32_Oven_3_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P32_Oven_3_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 4 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P42_Oven_4_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P42_Oven_4_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P42_Oven_4_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P42_Oven_4_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P42_Oven_4_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P42_Oven_4_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P42_Oven_4_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P42_Oven_4_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P42_Oven_4_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P42_Oven_4_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P42_Oven_4_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P42_Oven_4_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 5 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P52_Oven_5_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P52_Oven_5_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P52_Oven_5_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P52_Oven_5_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P52_Oven_5_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P52_Oven_5_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P52_Oven_5_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P52_Oven_5_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P52_Oven_5_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P52_Oven_5_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P52_Oven_5_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P52_Oven_5_Upper_ai_rtd11",
        },
      },
    ],
    dataSetLower: [
      {
        ovenTitle: "Oven 1 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P11_Oven_1_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P11_Oven_1_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P11_Oven_1_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P11_Oven_1_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P11_Oven_1_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P11_Oven_1_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P11_Oven_1_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P11_Oven_1_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P11_Oven_1_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P11_Oven_1_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P11_Oven_1_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P11_Oven_1_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 2 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P21_Oven_2_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P21_Oven_2_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P21_Oven_2_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P21_Oven_2_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P21_Oven_2_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P21_Oven_2_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P21_Oven_2_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P21_Oven_2_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P21_Oven_2_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P21_Oven_2_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P21_Oven_2_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P21_Oven_2_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 3 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P31_Oven_3_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P31_Oven_3_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P31_Oven_3_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P31_Oven_3_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P31_Oven_3_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P31_Oven_3_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P31_Oven_3_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P31_Oven_3_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P31_Oven_3_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P31_Oven_3_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P31_Oven_3_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P31_Oven_3_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 4 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P41_Oven_4_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P41_Oven_4_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P41_Oven_4_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P41_Oven_4_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P41_Oven_4_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P41_Oven_4_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P41_Oven_4_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P41_Oven_4_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P41_Oven_4_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P41_Oven_4_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P41_Oven_4_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P41_Oven_4_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 5 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P51_Oven_5_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P51_Oven_5_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P51_Oven_5_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P51_Oven_5_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P51_Oven_5_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P51_Oven_5_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P51_Oven_5_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P51_Oven_5_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P51_Oven_5_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P51_Oven_5_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P51_Oven_5_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P51_Oven_5_Lower_ai_rtd11",
        },
      },
    ],
    dataSetUpper2: [
      {
        ovenTitle: "Oven 1 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P52_Oven_1_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P52_Oven_1_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P52_Oven_1_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P52_Oven_1_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P52_Oven_1_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P52_Oven_1_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P52_Oven_1_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P52_Oven_1_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P52_Oven_1_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P52_Oven_1_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P52_Oven_1_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P52_Oven_1_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 2 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P57_Oven_2_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P57_Oven_2_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P57_Oven_2_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P57_Oven_2_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P57_Oven_2_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P57_Oven_2_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P57_Oven_2_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P57_Oven_2_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P57_Oven_2_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P57_Oven_2_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P57_Oven_2_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P57_Oven_2_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 3 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P62_Oven_3_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P62_Oven_3_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P62_Oven_3_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P62_Oven_3_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P62_Oven_3_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P62_Oven_3_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P62_Oven_3_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P62_Oven_3_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P62_Oven_3_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P62_Oven_3_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P62_Oven_3_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P62_Oven_3_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 4 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P67_Oven_4_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P67_Oven_4_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P67_Oven_4_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P67_Oven_4_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P67_Oven_4_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P67_Oven_4_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P67_Oven_4_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P67_Oven_4_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P67_Oven_4_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P67_Oven_4_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P67_Oven_4_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P67_Oven_4_Upper_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 5 Upper",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P72_Oven_5_Upper_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P72_Oven_5_Upper_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P72_Oven_5_Upper_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P72_Oven_5_Upper_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P72_Oven_5_Upper_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P72_Oven_5_Upper_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P72_Oven_5_Upper_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P72_Oven_5_Upper_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P72_Oven_5_Upper_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P72_Oven_5_Upper_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P72_Oven_5_Upper_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P72_Oven_5_Upper_ai_rtd11",
        },
      },
    ],
    dataSetLower2: [
      {
        ovenTitle: "Oven 1 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P51_Oven_1_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P51_Oven_1_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P51_Oven_1_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P51_Oven_1_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P51_Oven_1_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P51_Oven_1_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P51_Oven_1_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P51_Oven_1_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P51_Oven_1_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P51_Oven_1_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P51_Oven_1_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P51_Oven_1_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 2 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P56_Oven_2_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P56_Oven_2_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P56_Oven_2_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P56_Oven_2_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P56_Oven_2_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P56_Oven_2_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P56_Oven_2_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P56_Oven_2_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P56_Oven_2_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P56_Oven_2_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P56_Oven_2_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P56_Oven_2_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 3 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P61_Oven_3_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P61_Oven_3_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P61_Oven_3_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P61_Oven_3_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P61_Oven_3_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P61_Oven_3_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P61_Oven_3_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P61_Oven_3_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P61_Oven_3_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P61_Oven_3_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P61_Oven_3_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P61_Oven_3_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 4 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P66_Oven_4_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P66_Oven_4_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P66_Oven_4_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P66_Oven_4_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P66_Oven_4_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P66_Oven_4_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P66_Oven_4_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P66_Oven_4_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P66_Oven_4_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P66_Oven_4_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P66_Oven_4_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P66_Oven_4_Lower_ai_rtd11",
        },
      },
      {
        ovenTitle: "Oven 5 Lower",
        ovenValue: {
          txtcolorControl1: "black",
          ValControl1: "",
          Control1: "Program-P71_Oven_5_Lower_ai_rtd01",
          txtcolorControl2: "black",
          ValControl2: "",
          Control2: "Program-P71_Oven_5_Lower_ai_rtd02",
          txtcolorOTop: "white",
          ValOTop: "",
          OTop: "Program-P71_Oven_5_Lower_ai_rtd04",
          txtcolorCTop: "white",
          ValCTop: "",
          CTop: "Program-P71_Oven_5_Lower_ai_rtd05",
          txtcolorDTop: "white",
          ValDTop: "",
          DTop: "Program-P71_Oven_5_Lower_ai_rtd06",
          txtcolorOTopC: "white",
          ValOTopC: "",
          OTopC: "Program-P71_Oven_5_Lower_ai_rtd07",
          txtcolorDTopC: "white",
          ValDTopC: "",
          DTopC: "Program-P71_Oven_5_Lower_ai_rtd08",
          txtcolorOBotC: "white",
          ValOBotC: "",
          OBotC: "Program-P71_Oven_5_Lower_ai_rtd12",
          txtcolorDBotC: "white",
          ValDBotC: "",
          DBotC: "Program-P71_Oven_5_Lower_ai_rtd13",
          txtcolorOBot: "white",
          ValOBot: "",
          OBot: "Program-P71_Oven_5_Lower_ai_rtd09",
          txtcolorCBot: "white",
          ValCBot: "",
          CBot: "Program-P71_Oven_5_Lower_ai_rtd10",
          txtcolorDBot: "white",
          ValDBot: "",
          DBot: "Program-P71_Oven_5_Lower_ai_rtd11",
        },
      },
    ],
    flexerSet2: [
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
    flexerSet: [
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
    flexerZoneSet: [],
    reloadTime: 20,
    lstFactory: [
      {
        NAME: "Factory #1",
        CODE: 1,
      },
      {
        NAME: "Factory #2",
        CODE: 2,
      },
    ],
    selectedFactory: 1,
    isMaximized: false,
    interval: null,

    parentLayoutHeight: 0,
    childrenLayoutHeight: 0,
  }),

  async created() {
    this.onSearch();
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
      return this._calculateHeight(this.formContainerHeight, 90);
    },
    flexerSetLength() {
      return this.selectedFactory === 1 ? this.flexerSet.length : this.flexerSet2.length;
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
      this.autoRefresh();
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

      try {
        if (this.selectedFactory == 1) {
          this.onSetDataFunc(this.flexerSet, dataObj, 0);
          this.onSetDataFunc2(this.dataSetUpper, dataObj, 0);
          this.onSetDataFunc2(this.dataSetLower, dataObj, 0);
        } else {
          this.onSetDataFunc(this.flexerSet2, dataObj, 0);
          this.onSetDataFunc2(this.dataSetUpper2, dataObj, 0);
          this.onSetDataFunc2(this.dataSetLower2, dataObj, 0);
        }
      } catch (error) {
        console.log(error);
      }
    },
    onSetDataFunc(data, dataObj, precision = 1) {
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
              if(_e.title === "Stretch") {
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
              if(_e.title === "Stretch") {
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
    onSetDataFunc2(data, dataObj, precision = 1) {
      data.forEach((e) => {
        if (e.ovenValue.ValControl1 != "" && e.ovenValue.ValControl1 != this._formatNumber(parseFloat(dataObj[e.ovenValue.Control1]), precision)) {
          e.ovenValue.ValControl1 = this._formatNumber(parseFloat(dataObj[e.ovenValue.Control1]), precision);
          e.ovenValue.txtcolorControl1 = "red";
        } else {
          e.ovenValue.ValControl1 = this._formatNumber(parseFloat(dataObj[e.ovenValue.Control1]), precision);
          e.ovenValue.txtcolorControl1 = "black";
        }
        if (e.ovenValue.ValControl2 != "" && e.ovenValue.ValControl2 != this._formatNumber(parseFloat(dataObj[e.ovenValue.Control2]), precision)) {
          e.ovenValue.ValControl2 = this._formatNumber(parseFloat(dataObj[e.ovenValue.Control2]), precision);
          e.ovenValue.txtcolorControl2 = "red";
        } else {
          e.ovenValue.ValControl2 = this._formatNumber(parseFloat(dataObj[e.ovenValue.Control2]), precision);
          e.ovenValue.txtcolorControl2 = "black";
        }
        if (e.ovenValue.ValOTop != "" && e.ovenValue.ValOTop != this._formatNumber(parseFloat(dataObj[e.ovenValue.OTop]), precision)) {
          e.ovenValue.ValOTop = this._formatNumber(parseFloat(dataObj[e.ovenValue.OTop]), precision);
          e.ovenValue.txtcolorOTop = "red";
        } else {
          e.ovenValue.ValOTop = this._formatNumber(parseFloat(dataObj[e.ovenValue.OTop]), precision);
          e.ovenValue.txtcolorOTop = "white";
        }
        if (e.ovenValue.ValCTop != "" && e.ovenValue.ValCTop != this._formatNumber(parseFloat(dataObj[e.ovenValue.CTop]), precision)) {
          e.ovenValue.ValCTop = this._formatNumber(parseFloat(dataObj[e.ovenValue.CTop]), precision);
          e.ovenValue.txtcolorCTop = "red";
        } else {
          e.ovenValue.ValCTop = this._formatNumber(parseFloat(dataObj[e.ovenValue.CTop]), precision);
          e.ovenValue.txtcolorCTop = "white";
        }
        if (e.ovenValue.ValDTop != "" && e.ovenValue.ValDTop != this._formatNumber(parseFloat(dataObj[e.ovenValue.DTop]), precision)) {
          e.ovenValue.ValDTop = this._formatNumber(parseFloat(dataObj[e.ovenValue.DTop]), precision);
          e.ovenValue.txtcolorDTop = "red";
        } else {
          e.ovenValue.ValDTop = this._formatNumber(parseFloat(dataObj[e.ovenValue.DTop]), precision);
          e.ovenValue.txtcolorDTop = "white";
        }
        if (e.ovenValue.ValOTopC != "" && e.ovenValue.ValOTopC !=  this._formatNumber(parseFloat(dataObj[e.ovenValue.OTopC]), precision)) {
          e.ovenValue.ValOTopC = this._formatNumber(parseFloat(dataObj[e.ovenValue.OTopC]), precision);
          e.ovenValue.txtcolorOTopC = "red";
        } else {
          e.ovenValue.ValOTopC = this._formatNumber(parseFloat(dataObj[e.ovenValue.OTopC]), precision);
          e.ovenValue.txtcolorOTopC = "white";
        }
        if (e.ovenValue.ValDTopC != "" && e.ovenValue.ValDTopC != this._formatNumber(parseFloat(dataObj[e.ovenValue.DTopC]), precision)) {
          e.ovenValue.ValDTopC = this._formatNumber(parseFloat(dataObj[e.ovenValue.DTopC]), precision);
          e.ovenValue.txtcolorDTopC = "red";
        } else {
          e.ovenValue.ValDTopC = this._formatNumber(parseFloat(dataObj[e.ovenValue.DTopC]), precision);
          e.ovenValue.txtcolorDTopC = "white";
        }
        if (e.ovenValue.ValOBotC != "" && e.ovenValue.ValOBotC != this._formatNumber(parseFloat(dataObj[e.ovenValue.OBotC]), precision)) {
          e.ovenValue.ValOBotC = this._formatNumber(parseFloat(dataObj[e.ovenValue.OBotC]), precision);
          e.ovenValue.txtcolorOBotC = "red";
        } else {
          e.ovenValue.ValOBotC = this._formatNumber(parseFloat(dataObj[e.ovenValue.OBotC]), precision);
          e.ovenValue.txtcolorOBotC = "white";
        }
        if (e.ovenValue.ValDBotC != "" && e.ovenValue.ValDBotC != this._formatNumber(parseFloat(dataObj[e.ovenValue.DBotC]), precision)) {
          e.ovenValue.ValDBotC = this._formatNumber(parseFloat(dataObj[e.ovenValue.DBotC]), precision);
          e.ovenValue.txtcolorDBotC = "red";
        } else {
          e.ovenValue.ValDBotC = this._formatNumber(parseFloat(dataObj[e.ovenValue.DBotC]), precision);
          e.ovenValue.txtcolorDBotC = "white";
        }
        if (e.ovenValue.ValOBot != "" && e.ovenValue.ValOBot != this._formatNumber(parseFloat(dataObj[e.ovenValue.OBot]), precision)) {
          e.ovenValue.ValOBot = this._formatNumber(parseFloat(dataObj[e.ovenValue.OBot]), precision);
          e.ovenValue.txtcolorOBot = "red";
        } else {
          e.ovenValue.ValOBot = this._formatNumber(parseFloat(dataObj[e.ovenValue.OBot]), precision);
          e.ovenValue.txtcolorOBot = "white";
        }
        if (e.ovenValue.ValCBot != "" && e.ovenValue.ValCBot != this._formatNumber(parseFloat(dataObj[e.ovenValue.CBot]), precision)) {
          e.ovenValue.ValCBot = this._formatNumber(parseFloat(dataObj[e.ovenValue.CBot]), precision);
          e.ovenValue.txtcolorCBot = "red";
        } else {
          e.ovenValue.ValCBot = this._formatNumber(parseFloat(dataObj[e.ovenValue.CBot]), precision);
          e.ovenValue.txtcolorCBot = "white";
        }
        if (e.ovenValue.ValDBot != "" && e.ovenValue.ValDBot != this._formatNumber(parseFloat(dataObj[e.ovenValue.DBot]), precision)) {
          e.ovenValue.ValDBot = this._formatNumber(parseFloat(dataObj[e.ovenValue.DBot]), precision);
          e.ovenValue.txtcolorDBot = "red";
        } else {
          e.ovenValue.ValDBot = this._formatNumber(parseFloat(dataObj[e.ovenValue.DBot]), precision);
          e.ovenValue.txtcolorDBot = "white";
        }
      });
    },
    autoRefresh() {
      this.interval = setInterval(() => {
        this.onSearch();
      }, this.reloadTime * 1000);
    },
  },
};
</script>

<style lang="scss" scoped>
.borderBlue {
  border: 5px solid blue;
}
</style>
