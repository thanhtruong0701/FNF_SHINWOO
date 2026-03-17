<template>
  <div>
    <GwGridLayout dense @callBackHeight="parentLayoutHeight = $event">
      <GwFlexBox colspan="3">
        <v-sheet width="45%" class="mr-1">
          <BaseSelect
            item-value="CODE"
            item-text="NAME"
            :label="$t('value')"
            :lstData="lstFactory"
            v-model="selectedFactory"
            null
          />
        </v-sheet>
        <v-sheet width="45%">
          <BaseSelect
            :label="$t('average_by')"
            v-model="average_by"
            :lstData="average_by_list"
            item-text="NAME"
            item-value="CODE"
          />
        </v-sheet>
      </GwFlexBox>

      <GwFlexBox colspan="3">
        <span class="mr-2">{{ $t("standard_time") }}: &nbsp;</span>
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
      </GwFlexBox>

      <BaseSelect
        colspan="1"
        :label="$t('period')"
        v-model="period"
        :lstData="period_list"
        item-text="NAME"
        item-value="CODE"
      />

      <GwFlexBox colspan="3" justify="space-between">
        <v-sheet>
          <BaseButton
            btn_type="icon"
            icon_type="skip_prev"
            @onclick="minusPeriod"
          />
        </v-sheet>
        <v-sheet width="40%">
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="date_to"
            :label="$t('date_to')"
            :placeholder="$t('date_to')"
            :hint="$t('date_to')"
            @valueChanged="changedToDate"
          />
        </v-sheet>
        <v-sheet width="40%">
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="date_from"
            :label="$t('date_from')"
            :placeholder="$t('date_from')"
            :hint="$t('date_from')"
            @valueChanged="changedFromDate"
          />
        </v-sheet>
        <v-sheet>
          <BaseButton
            btn_type="icon"
            icon_type="skip_next"
            @onclick="addPeriod"
          />
        </v-sheet>
      </GwFlexBox>

      <GwFlexBox colspan="2" justify="end">
        <BaseButton icon_type="search" btn_text="Search" @onclick="onSearch" />
      </GwFlexBox>

      <v-card colspan="2" outlined :height="treeViewHeight">
        <GwTreeView
          :items="selectedFactory == 1 ? items : items2"
          height="100%"
          keyValue="id"
          keyDisplay="name"
          selectionMode="multiple"
          checkBoxesMode="selectAll"
          itemsExpr="children"
          @onSelectionChanged="onSelectionChanged"
        />
      </v-card>

      <BaseGridView
        colspan="10"
        ref="grdFactors"
        :header="selectedFactory === 1 ? grdHeader : grdHeader2"
        :setting="true"
        :autoresize="false"
        :headertype="1"
        :height="treeViewHeight"
        @cellDblClick="onDblClickCell"
      />
      <!-- <v-pagination
        colspan="12"
        v-if="average_by == 'min'"
        v-model="page"        
        :length="page_length"
      /> -->
    </GwGridLayout>
    <ChartDialog
      ref="refChart"
      :data_tags="dataTags" 
      :uom_tags="uomTags"
      :treeArray="selectedFactory === 1 ? items : items2"
      :tag="tag"
      :time="time"
      :factory="selectedFactory"
      @onReport="onReport"
    />
  </div>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    ChartDialog: () => import("@/components/dialog/ChartDialog_medf050"),
  },

  data: () => ({
    parentLayoutHeight: 0,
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

        "CTD_1_PT_8202": "kPa",
        "CTD_1_PT_8602": "kPa",
        "CTD_1_PT_8302": "kPa",

        "CTD_1_LT_1101": "%",
        "CTD_1_LT_1111": "%",

        "CTD_RS485_1BL_1200AAMP": "AMP",
        "CTD_RS485_1BL_1200BAMP": "AMP",
        "CTD_1_RF_1120R": "Kg/h",
        "CTD_1_PT_1221": "kPa",
        "CTD_1_DP_1201": "kPa",
        "CTD_1_DP_1202": "kPa",
        "CTD_1_DP_1203": "kPa",
        "CTD_1_TE_1251": "℃",
        "CTD_1_TE_1253": "℃",
        "CTD_RS485_1TIA_1231PV": "℃",
        "CTD_1_TE_1232": "℃",

        "CTD_1_LT_1353": "%",
        "CTD_RS485_1BL_1300AAMP": "AMP",
        "CTD_RS485_1BL_1300BAMP": "AMP",
        "CTD_1_PT_1351": "kPa",
        "CTD_1_DP_1301": "kPa",
        "CTD_1_DP_1302": "kPa",
        "CTD_RS485_1TIA_1331PV": "℃",
        "CTD_1_TE_1353": "℃",
        "CTD_1_TE_1354": "℃",
        "CTD_1_TE_1355": "℃",
        "CTD_1_TE_1356": "℃",
        "CTD_1_TE_1357": "℃",
        "CTD_1_TE_1358": "℃",
        "CTD_1_TE_1359": "℃",
        "CTD_RS485_1M_1300HZ": "Hz",

        "CTD_RS485_1BL_1400AAMP": "AMP",
        "CTD_RS485_1BL_1400BAMP": "AMP",
        "CTD_1_PT_1441": "kPa",
        "CTD_1_DP_1401": "kPa",
        "CTD_RS485_1TIA_1451PV": "℃",

        "CTD_RS485_1LIC_1552MV": "MV",
        "CTD_1_LT_1551": "%",
        "CTD_RS485_1FIC_1523PV": "m³/min",
        "CTD_RS485_1RF_1500HZ": "Hz",
        "CTD_1_1RF_1500_CAP": "Kg/h",

        "CTD_1_PT_1541": "kPa",
        "CTD_1_DP_1501": "kPa",
        "CTD_1_DP_1502": "kPa",
        "CTD_1_DP_1503": "kPa",
        "CTD_RS485_1TIC_1501PV": "℃",
        "CTD_RS485_1TIC_1502PV": "℃",
        "CTD_RS485_1TIC_1503PV": "℃",
        "CTD_1_TE_1551": "℃",

        "CTD_1_TE_1552": "℃",
        "CTD_1_TE_1553": "℃",
        "CTD_1_TE_1554": "℃",
        "CTD_1_TE_1555": "℃",
        "CTD_1_TE_1556": "℃",
        "CTD_1_TE_1557": "℃",
        "CTD_1_TE_1558": "℃",
        "CTD_1_TE_1559": "℃",

        "CTD_RS485_1RF_1610HZ": "Hz",
        "CTD_RS485_1M_1600AMP": "rpm",
        "CTD_RS485_1M_1600HZ": "Hz",
        "CTD_RS485_1BL_1600AAMP": "AMP",
        "CTD_RS485_1BL_1600BAMP": "AMP",
        "CTD_1_PT_1621": "kPa",
        "CTD_1_DP_1601": "kPa",
        "CTD_1_DP_1602": "kPa",
        "CTD_1_TE_1601": "℃",
        "CTD_1_TE_1652": "℃",
        
        "CTD_1_FIT_1711": "m³/min",
        "CTD_1_FIT_1715": "m³/min",
        "CTD_1_PC_1715": "ppm",
        // "": "MV", // THIẾU NÈ
        "CTD_RS485_1BL_1701AAMP": "AMP",
        "CTD_RS485_1BL_1701BAMP": "AMP",
        "CTD_1_PT_1751": "kPa",

        "CTD_1_DP_1701": "kPa",
        "CTD_1_DP_1702": "kPa",
        "CTD_1_DP_1703": "kPa",
        "CTD_1_DP_1704": "kPa",
        "CTD_1_TE_1222": "℃",
        "CTD_1_TE_1721": "℃",
        "CTD_1_TE_1724": "℃",
        "CTD_1_TE_1728": "℃",
        "CTD_1_TE_1729": "℃",
        "CTD_1_TE_1731": "℃",
        "CTD_1_TE_1751": "℃",
        "CTD_1_TE_1731A": "℃",
        "CTD_1_TE_1731B": "℃",
        "CTD_1_TE_1791": "℃",
        "CTD_RS485_1TIA_1861aPV": "℃",
        "CTD_RS485_1TIA_1861bPV": "℃",
        "CTD_1_TE_1832": "℃",
        "CTD_1_PT_1805": "kPa",
        "CTD_1_PT_1821": "kPa",
        "CTD_1_PT_1831": "kPa",
        "CTD_1_PT_1851": "kPa",

        "CTD_1_LT_1901": "%",
        "CTD_1_LT_1911": "%",
        "CTD_RS485_1BL_1920AMP": "AMP",
        "CTD_RS485_1BL_1920HZ": "Hz"
      }
    ],
    data_tags: {
      "CTD_1_PT_8202": "CTD_1_PT_8202",
      "CTD_1_PT_8602": "CTD_1_PT_8602",
      "CTD_1_PT_8302": "CTD_1_PT_8302",

      "CTD_1_LT_1101": "CTD_1_LT_1101",
      "CTD_1_LT_1111": "CTD_1_LT_1111",

      "CTD_RS485_1BL_1200AAMP": "CTD_RS485_1BL_1200AAMP",
      "CTD_RS485_1BL_1200BAMP": "CTD_RS485_1BL_1200BAMP",
      "CTD_1_RF_1120R": "CTD_1_RF_1120R",
      "CTD_1_PT_1221": "CTD_1_PT_1221",
      "CTD_1_DP_1201": "CTD_1_DP_1201",
      "CTD_1_DP_1202": "CTD_1_DP_1202",
      "CTD_1_DP_1203": "CTD_1_DP_1203",
      "CTD_1_TE_1251": "CTD_1_TE_1251",
      "CTD_1_TE_1253": "CTD_1_TE_1253",
      "CTD_RS485_1TIA_1231PV": "CTD_RS485_1TIA_1231PV",
      "CTD_1_TE_1232": "CTD_1_TE_1232",

      "CTD_1_LT_1353": "CTD_1_LT_1353",
      "CTD_RS485_1BL_1300AAMP": "CTD_RS485_1BL_1300AAMP",
      "CTD_RS485_1BL_1300BAMP": "CTD_RS485_1BL_1300BAMP",
      "CTD_1_PT_1351": "CTD_1_PT_1351",
      "CTD_1_DP_1301": "CTD_1_DP_1301",
      "CTD_1_DP_1302": "CTD_1_DP_1302",
      "CTD_RS485_1TIA_1331PV": "CTD_RS485_1TIA_1331PV",
      "CTD_1_TE_1353": "CTD_1_TE_1353",
      "CTD_1_TE_1354": "CTD_1_TE_1354",
      "CTD_1_TE_1355": "CTD_1_TE_1355",
      "CTD_1_TE_1356": "CTD_1_TE_1356",
      "CTD_1_TE_1357": "CTD_1_TE_1357",
      "CTD_1_TE_1358": "CTD_1_TE_1358",
      "CTD_1_TE_1359": "CTD_1_TE_1359",
      "CTD_RS485_1M_1300HZ": "CTD_RS485_1M_1300HZ",

      "CTD_RS485_1BL_1400AAMP": "CTD_RS485_1BL_1400AAMP",
      "CTD_RS485_1BL_1400BAMP": "CTD_RS485_1BL_1400BAMP",
      "CTD_1_PT_1441": "CTD_1_PT_1441",
      "CTD_1_DP_1401": "CTD_1_DP_1401",
      "CTD_RS485_1TIA_1451PV": "CTD_RS485_1TIA_1451PV",

      "CTD_RS485_1LIC_1552MV": "CTD_RS485_1LIC_1552MV",
      "CTD_1_LT_1551": "CTD_1_LT_1551",
      "CTD_RS485_1FIC_1523PV": "CTD_RS485_1FIC_1523PV",
      "CTD_RS485_1RF_1500HZ": "CTD_RS485_1RF_1500HZ",
      "CTD_1_1RF_1500_CAP": "CTD_1_1RF_1500_CAP",

      "CTD_1_PT_1541": "CTD_1_PT_1541",
      "CTD_1_DP_1501": "CTD_1_DP_1501",
      "CTD_1_DP_1502": "CTD_1_DP_1502",
      "CTD_1_DP_1503": "CTD_1_DP_1503",
      "CTD_RS485_1TIC_1501PV": "CTD_RS485_1TIC_1501PV",
      "CTD_RS485_1TIC_1502PV": "CTD_RS485_1TIC_1502PV",
      "CTD_RS485_1TIC_1503PV": "CTD_RS485_1TIC_1503PV",
      "CTD_1_TE_1551": "CTD_1_TE_1551",

      "CTD_1_TE_1552": "CTD_1_TE_1552",
      "CTD_1_TE_1553": "CTD_1_TE_1553",
      "CTD_1_TE_1554": "CTD_1_TE_1554",
      "CTD_1_TE_1555": "CTD_1_TE_1555",
      "CTD_1_TE_1556": "CTD_1_TE_1556",
      "CTD_1_TE_1557": "CTD_1_TE_1557",
      "CTD_1_TE_1558": "CTD_1_TE_1558",
      "CTD_1_TE_1559": "CTD_1_TE_1559",

      "CTD_RS485_1RF_1610HZ": "CTD_RS485_1RF_1610HZ",
      "CTD_RS485_1M_1600AMP": "CTD_RS485_1M_1600AMP",
      "CTD_RS485_1M_1600HZ": "CTD_RS485_1M_1600HZ",
      "CTD_RS485_1BL_1600AAMP": "CTD_RS485_1BL_1600AAMP",
      "CTD_RS485_1BL_1600BAMP": "CTD_RS485_1BL_1600BAMP",
      "CTD_1_PT_1621": "CTD_1_PT_1621",
      "CTD_1_DP_1601": "CTD_1_DP_1601",
      "CTD_1_DP_1602": "CTD_1_DP_1602",
      "CTD_1_TE_1601": "CTD_1_TE_1601",
      "CTD_1_TE_1652": "CTD_1_TE_1652",
      
      "CTD_1_FIT_1711": "CTD_1_FIT_1711",
      "CTD_1_FIT_1715": "CTD_1_FIT_1715",
      "CTD_1_PC_1715": "CTD_1_PC_1715",
      // "": "MV", // THIẾU NÈ
      "CTD_RS485_1BL_1701AAMP": "CTD_RS485_1BL_1701AAMP",
      "CTD_RS485_1BL_1701BAMP": "CTD_RS485_1BL_1701BAMP",
      "CTD_1_PT_1751": "CTD_1_PT_1751",

      "CTD_1_DP_1701": "CTD_1_DP_1701",
      "CTD_1_DP_1702": "CTD_1_DP_1702",
      "CTD_1_DP_1703": "CTD_1_DP_1703",
      "CTD_1_DP_1704": "CTD_1_DP_1704",
      "CTD_1_TE_1222": "CTD_1_TE_1222",
      "CTD_1_TE_1721": "CTD_1_TE_1721",
      "CTD_1_TE_1724": "CTD_1_TE_1724",
      "CTD_1_TE_1728": "CTD_1_TE_1728",
      "CTD_1_TE_1729": "CTD_1_TE_1729",
      "CTD_1_TE_1731": "CTD_1_TE_1731",
      "CTD_1_TE_1751": "CTD_1_TE_1751",
      "CTD_1_TE_1731A": "CTD_1_TE_1731A",
      "CTD_1_TE_1731B": "CTD_1_TE_1731B",
      "CTD_1_TE_1791": "CTD_1_TE_1791",
      "CTD_RS485_1TIA_1861aPV": "CTD_RS485_1TIA_1861aPV",
      "CTD_RS485_1TIA_1861bPV": "CTD_RS485_1TIA_1861bPV",
      "CTD_1_TE_1832": "CTD_1_TE_1832",
      "CTD_1_PT_1805": "CTD_1_PT_1805",
      "CTD_1_PT_1821": "CTD_1_PT_1821",
      "CTD_1_PT_1831": "CTD_1_PT_1831",
      "CTD_1_PT_1851": "CTD_1_PT_1851",

      "CTD_1_LT_1901": "CTD_1_LT_1901",
      "CTD_1_LT_1911": "CTD_1_LT_1911",
      "CTD_RS485_1BL_1920AMP": "CTD_RS485_1BL_1920AMP",
      "CTD_RS485_1BL_1920HZ": "CTD_RS485_1BL_1920HZ"
    },

    data2: [
      {
        item: "Unit",

        "CTD_2_PT_8202": "kPa",
        "CTD_2_PT_8602": "kPa",
        "CTD_2_PT_8302": "kPa",

        "CTD_2_LT_1101": "%",
        "CTD_2_LT_1111": "%",

        "CTD_2RS485_2BL_1200AAMP": "AMP",
                      
        "CTD_2_RF_1120R": "Kg/h",
        "CTD_2_PT_1221": "kPa",
        "CTD_2_DP_1201": "kPa",
        "CTD_2_DP_1202": "kPa",
        "CTD_2_DP_1203": "kPa",
        "CTD_2_TE_1251": "℃",
        "CTD_2_TE_1253": "℃",
        "CTD_2RS485_2TE_1231B": "℃",
        "CTD_2_TE_1232": "℃",

        "CTD_2_LT_1353": "%",
        "CTD_2RS485_2BL_1300AAMP": "AMP",
        "CTD_2RS485_2BL_1300BAMP": "AMP",
        "CTD_2_PT_1351": "kPa",
        "CTD_2_DP_1301": "kPa",
        "CTD_2_DP_1302": "kPa",
        "CTD_2RS485_2TIA_1331PV": "℃",
        "CTD_2_TE_1353": "℃",
        "CTD_2_TE_1354": "℃",
        "CTD_2_TE_1355": "℃",
        "CTD_2_TE_1356": "℃",
        "CTD_2_TE_1357": "℃",
        "CTD_2_TE_1358": "℃",
        "CTD_2_TE_1359": "℃",
        "CTD_2RS485_2M_1300HZ": "Hz",

        "CTD_2RS485_2BL_1400AAMP": "AMP",
        "CTD_2RS485_2BL_1400BAMP": "AMP",
        "CTD_2_PT_1441": "kPa",
        "CTD_2_DP_1401": "kPa",
        "CTD_2RS485_2TIA_1451PV": "℃",

        "CTD_2RS485_2LIC_1552MV": "MV",
        "CTD_2_LT_1551": "%",
        "CTD_2RS485_2FIC_1523PV": "m³/min",
        "CTD_2RS485_2RF_1500HZ": "Hz",
        "CTD_2_2RF_1500_CAP": "Kg/h",

        "CTD_2_PT_1541": "kPa",
        "CTD_2_DP_1501": "kPa",
        "CTD_2_DP_1502": "kPa",
        "CTD_2_DP_1503": "kPa",
        "CTD_2RS485_2TIC_1501PV": "℃",
        "CTD_2RS485_2TIC_1502PV": "℃",
        "CTD_2RS485_2TIC_1503PV": "℃",
        "CTD_2_TE_1551": "℃",

        "CTD_2_TE_1552": "℃",
        "CTD_2_TE_1553": "℃",
        "CTD_2_TE_1554": "℃",
        "CTD_2_TE_1555": "℃",
        "CTD_2_TE_1556": "℃",
        "CTD_2_TE_1557": "℃",
        "CTD_2_TE_1558": "℃",
        "CTD_2_TE_1559": "℃",

        "CTD_2RS485_2RF_1610HZ": "Hz",
        "CTD_2RS485_2M_1600AMP": "rpm",
        "CTD_2RS485_2M_1600HZ": "Hz",
        "CTD_2RS485_2BL_1600AAMP": "AMP",
        "CTD_2RS485_2BL_1600BAMP": "AMP",								 
        "CTD_2_PT_1621": "kPa",
        "CTD_2_DP_1601": "kPa",
        "CTD_2_DP_1602": "kPa",
        "CTD_2_TE_1601": "℃",
        "CTD_2_TE_1652": "℃",

        "CTD_2_FIT_1711": "m³/min",
        "CTD_2_FIT_1715": "m³/min",
        "CTD_2_PC_1715": "ppm",
        // "": "MV", // thiếu nè
        "CTD_2RS485_2BL_1701AAMP": "AMP",
        "CTD_2RS485_2BL_1701BAMP": "AMP",								 
        "CTD_2_PT_1751": "kPa",

        "CTD_2_DP_1701": "kPa",
        "CTD_2_DP_1702": "kPa",
        "CTD_2_DP_1703": "kPa",
        "CTD_2_DP_1704": "kPa",
        "CTD_2_TE_1222": "℃",
        "CTD_2_TE_1721": "℃",
        "CTD_2_TE_1724": "℃",
        "CTD_2_TE_1728": "℃",
        "CTD_2_TE_1729": "℃",
        "CTD_2_TE_1731": "℃",
        "CTD_2_TE_1751": "℃",
        "CTD_2_TE_1731A": "℃",
        "CTD_2_TE_1731B": "℃",						 
        "CTD_2_TE_1791": "℃",
        "CTD_2RS485_2TIA_1861aPV": "℃",
        "CTD_2RS485_2TIA_1861bPV": "℃",
        "CTD_2_TE_1832": "℃",
        "CTD_2_PT_1805": "kPa",
        "CTD_2_PT_1821": "kPa",
        "CTD_2_PT_1831": "kPa",
        "CTD_2_PT_1851": "kPa",

        "CTD_2_LT_1901": "%",
        "CTD_2_LT_1911": "%",
        "CTD_2RS485_2BL_1920AMP": "AMP",
        "CTD_2RS485_2BL_1920HZ": "Hz"
      }
    ],
    data_tags2: {
      "CTD_2_PT_8202": "CTD_2_PT_8202",
      "CTD_2_PT_8602": "CTD_2_PT_8602",
      "CTD_2_PT_8302": "CTD_2_PT_8302",

      "CTD_2_LT_1101": "CTD_2_LT_1101",
      "CTD_2_LT_1111": "CTD_2_LT_1111",

      "CTD_2RS485_2BL_1200AAMP": "CTD_2RS485_2BL_1200AAMP",
      "CTD_2RS485_2BL_1200BAMP": "CTD_2RS485_2BL_1200BAMP",
      "CTD_2_RF_1120R": "CTD_2_RF_1120R",
      "CTD_2_PT_1221": "CTD_2_PT_1221",
      "CTD_2_DP_1201": "CTD_2_DP_1201",
      "CTD_2_DP_1202": "CTD_2_DP_1202",
      "CTD_2_DP_1203": "CTD_2_DP_1203",
      "CTD_2_TE_1251": "CTD_2_TE_1251",
      "CTD_2_TE_1253": "CTD_2_TE_1253",
      "CTD_2RS485_2TIA_1231PV": "CTD_2RS485_2TIA_1231PV",
      "CTD_2_TE_1232": "CTD_2_TE_1232",

      "CTD_2_LT_1353": "CTD_2_LT_1353",
      "CTD_2RS485_2BL_1300AAMP": "CTD_2RS485_2BL_1300AAMP",
      "CTD_2RS485_2BL_1300BAMP": "CTD_2RS485_2BL_1300BAMP",
      "CTD_2_PT_1351": "CTD_2_PT_1351",
      "CTD_2_DP_1301": "CTD_2_DP_1301",
      "CTD_2_DP_1302": "CTD_2_DP_1302",
      "CTD_2RS485_2TIA_1331PV": "CTD_2RS485_2TIA_1331PV",
      "CTD_2_TE_1353": "CTD_2_TE_1353",
      "CTD_2_TE_1354": "CTD_2_TE_1354",
      "CTD_2_TE_1355": "CTD_2_TE_1355",
      "CTD_2_TE_1356": "CTD_2_TE_1356",
      "CTD_2_TE_1357": "CTD_2_TE_1357",
      "CTD_2_TE_1358": "CTD_2_TE_1358",
      "CTD_2_TE_1359": "CTD_2_TE_1359",
      "CTD_2RS485_2M_1300HZ": "CTD_2RS485_2M_1300HZ",

      "CTD_2RS485_2BL_1400AAMP": "CTD_2RS485_2BL_1400AAMP",
      "CTD_2RS485_2BL_1400BAMP": "CTD_2RS485_2BL_1400BAMP",
      "CTD_2_PT_1441": "CTD_2_PT_1441",
      "CTD_2_DP_1401": "CTD_2_DP_1401",
      "CTD_2RS485_2TIA_1451PV": "CTD_2RS485_2TIA_1451PV",

      "CTD_2RS485_2LIC_1552MV": "CTD_2RS485_2LIC_1552MV",
      "CTD_2_LT_1551": "CTD_2_LT_1551",
      "CTD_2RS485_2FIC_1523PV": "CTD_2RS485_2FIC_1523PV",
      "CTD_2RS485_2RF_1500HZ": "CTD_2RS485_2RF_1500HZ",
      "CTD_2_2RF_1500_CAP": "CTD_2_2RF_1500_CAP",

      "CTD_2_PT_1541": "CTD_2_PT_1541",
      "CTD_2_DP_1501": "CTD_2_DP_1501",
      "CTD_2_DP_1502": "CTD_2_DP_1502",
      "CTD_2_DP_1503": "CTD_2_DP_1503",
      "CTD_2RS485_2TIC_1501PV": "CTD_2RS485_2TIC_1501PV",
      "CTD_2RS485_2TIC_1502PV": "CTD_2RS485_2TIC_1502PV",
      "CTD_2RS485_2TIC_1503PV": "CTD_2RS485_2TIC_1503PV",
      "CTD_2_TE_1551": "CTD_2_TE_1551",

      "CTD_2_TE_1552": "CTD_2_TE_1552",
      "CTD_2_TE_1553": "CTD_2_TE_1553",
      "CTD_2_TE_1554": "CTD_2_TE_1554",
      "CTD_2_TE_1555": "CTD_2_TE_1555",
      "CTD_2_TE_1556": "CTD_2_TE_1556",
      "CTD_2_TE_1557": "CTD_2_TE_1557",
      "CTD_2_TE_1558": "CTD_2_TE_1558",
      "CTD_2_TE_1559": "CTD_2_TE_1559",

      "CTD_2RS485_2RF_1610HZ": "CTD_2RS485_2RF_1610HZ",
      "CTD_2RS485_2M_1600AMP": "CTD_2RS485_2M_1600AMP",
      "CTD_2RS485_2M_1600HZ": "CTD_2RS485_2M_1600HZ",
      "CTD_2RS485_2BL_1600AAMP": "CTD_2RS485_2BL_1600AAMP",
      "CTD_2RS485_2BL_1600BAMP": "CTD_2RS485_2BL_1600BAMP",
      "CTD_2_PT_1621": "CTD_2_PT_1621",
      "CTD_2_DP_1601": "CTD_2_DP_1601",
      "CTD_2_DP_1602": "CTD_2_DP_1602",
      "CTD_2_TE_1601": "CTD_2_TE_1601",
      "CTD_2_TE_1652": "CTD_2_TE_1652",
      
      "CTD_2_FIT_1711": "CTD_2_FIT_1711",
      "CTD_2_FIT_1715": "CTD_2_FIT_1715",
      "CTD_2_PC_1715": "CTD_2_PC_1715",
      // "": "MV", // THIẾU NÈ
      "CTD_2RS485_2BL_1701AAMP": "CTD_2RS485_2BL_1701AAMP",
      "CTD_2RS485_2BL_1701BAMP": "CTD_2RS485_2BL_1701BAMP",
      "CTD_2_PT_1751": "CTD_2_PT_1751",

      "CTD_2_DP_1701": "CTD_2_DP_1701",
      "CTD_2_DP_1702": "CTD_2_DP_1702",
      "CTD_2_DP_1703": "CTD_2_DP_1703",
      "CTD_2_DP_1704": "CTD_2_DP_1704",
      "CTD_2_TE_1222": "CTD_2_TE_1222",
      "CTD_2_TE_1721": "CTD_2_TE_1721",
      "CTD_2_TE_1724": "CTD_2_TE_1724",
      "CTD_2_TE_1728": "CTD_2_TE_1728",
      "CTD_2_TE_1729": "CTD_2_TE_1729",
      "CTD_2_TE_1731": "CTD_2_TE_1731",
      "CTD_2_TE_1751": "CTD_2_TE_1751",
      "CTD_2_TE_1731A": "CTD_2_TE_1731A",
      "CTD_2_TE_1731B": "CTD_2_TE_1731B",
      "CTD_2_TE_1791": "CTD_2_TE_1791",
      "CTD_2RS485_2TIA_1861aPV": "CTD_2RS485_2TIA_1861aPV",
      "CTD_2RS485_2TIA_1861bPV": "CTD_2RS485_2TIA_1861bPV",
      "CTD_2_TE_1832": "CTD_2_TE_1832",
      "CTD_2_PT_1805": "CTD_2_PT_1805",
      "CTD_2_PT_1821": "CTD_2_PT_1821",
      "CTD_2_PT_1831": "CTD_2_PT_1831",
      "CTD_2_PT_1851": "CTD_2_PT_1851",

      "CTD_2_LT_1901": "CTD_2_LT_1901",
      "CTD_2_LT_1911": "CTD_2_LT_1911",
      "CTD_2RS485_2BL_1920AMP": "CTD_2RS485_2BL_1920AMP",
      "CTD_2RS485_2BL_1920HZ": "CTD_2RS485_2BL_1920HZ"
    },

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

    items: [
      {
        id: 1,
        name: "Utility",
        field: "",
        children: [
          {
            id: "U-1",
            name: "N₂",
            field: "",
            children: [
              {
                id: "U-11",
                name: "1PT-8202",
                field: "CTD_1_PT_8202"                
              }              
            ]
          },
          {
            id: "U-2",
            name: "IA",
            field: "",
            children: [
              {
                id: 121,
                name: "1PT-8602",
                field: "CTD_1_PT_8602"
              }
            ]
          },
          {
            id: "U-3",
            name: "C.W",
            field: "",
            children: [
              {
                id: 131,
                name: "1PT-8302",
                field: "CTD_1_PT_8302"
              }
            ]
          }
        ]
      },
      {
        id: 2,
        name: "WET CHIP STORAGE SILO",
        field: "",
        children: [
          {
            id: 21,
            name: "T-1100",
            field: "",
            children: [
              {
                id: 211,
                name: "1LT-1101",
                field: "CTD_1_LT_1101"
              }
            ]
          },
          {
            id: 22,
            name: "T-1110",
            field: "",
            children: [
              {
                id: 221,
                name: "1LT-1111",
                field: "CTD_1_LT_1111"
              }
            ]
          }
        ]
      },
      {
        id: 3,
        name: "CRYSTALLIZE",
        field: "",
        children: [
          {
            id: 31,
            name: "1BL-1200",
            field: "",
            children: [
              {
                id: 311,
                name: "A",
                field: "CTD_RS485_1BL_1200AAMP"
              },
              {
                id: 312,
                name: "B",
                field: "CTD_RS485_1BL_1200BAMP"
              }
            ]
          },
          {
            id: 32,
            name: "1RF-1120"
          },
          {
            id: 33,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 331,
                name: "1PT-1221",
                field: "CTD_1_PT_1221"
              },
              {
                id: 332,
                name: "1DP-1201",
                field: "CTD_1_DP_1201"
              },
              {
                id: 333,
                name: "1DP-1202",
                field: "CTD_1_DP_1202"
              },
              {
                id: 334,
                name: "1DP-1203",
                field: "CTD_1_DP_1203"
              }
            ]
          },
          {
            id: 34,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 341,
                name: "1TE-1251",
                field: "CTD_1_TE_1251"
              },
              {
                id: 342,
                name: "1TE-1253",
                field: "CTD_1_TE_1253"
              },
              {
                id: 343,
                name: "1TE-1231",
                field: "CTD_RS485_1TIA_1231PV"
              },
              {
                id: 344,
                name: "1TE-1232",
                field: "CTD_1_TE_1232"
              }
            ]
          }
        ]
      },
      {
        id: 4,
        name: "PRE-HEATER",
        field: "",
        children: [
          {
            id: 41,
            name: "Chip level",
            field: "",
            children: [
              {
                id: 411,
                name: "1LIC-1353",
                field: "CTD_1_LT_1353"
              }
            ]
          },
          {
            id: 42,
            name: "1BL-1300",
            field: "",
            children: [
              {
                id: 421,
                name: "A",
                field: "CTD_RS485_1BL_1300AAMP"
              },
              {
                id: 422,
                name: "B",
                field: "CTD_RS485_1BL_1300BAMP"
              }
            ]
          },
          {
            id: 43,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 431,
                name: "1PT-1351",
                field: "CTD_1_PT_1351"
              },
              {
                id: 432,
                name: "1DP-1301",
                field: "CTD_1_DP_1301"
              },
              {
                id: 433,
                name: "1DP-1302",
                field: "CTD_1_DP_1302"
              }              
            ]
          },
          {
            id: 44,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 441,
                name: "1TE-1331",
                field: "CTD_RS485_1TIA_1331PV"
              },
              {
                id: 442,
                name: "1TE-1353",
                field: "CTD_1_TE_1353"
              },
              {
                id: 443,
                name: "1TE-1354",
                field: "CTD_1_TE_1354"
              }
            ]
          }
        ]
      },
      {
        id: 5,
        name: "PRE-HEATER",
        field: "",
        children: [
          {
            id: 51,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 511,
                name: "1TE-1355",
                field: "CTD_1_TE_1355"
              },
              {
                id: 512,
                name: "1TE-1356",
                field: "CTD_1_TE_1356"
              },
              {
                id: 513,
                name: "1TE-1357",
                field: "CTD_1_TE_1357"
              },
              {
                id: 514,
                name: "1TE-1358",
                field: "CTD_1_TE_1358"
              },
              {
                id: 515,
                name: "1TE-1359",
                field: "CTD_1_TE_1359"
              }
            ]
          },
          {
            id: 52,
            name: "1M-1300",
            field: ""
          }
        ]
      },
      {
        id: 6,
        name: "CONVEYING",
        field: "",
        children: [
          {
            id: 61,
            name: "1BL-1400",
            field: "",
            children: [
              {
                id: 611,
                name: "A",
                field: "CTD_RS485_1BL_1400AAMP"
              },
              {
                id: 612,
                name: "B",
                field: "CTD_RS485_1BL_1400BAMP"
              }
            ]
          },
          {
            id: 62,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 621,
                name: "1PT-1441",
                field: "CTD_1_PT_1441"
              },
              {
                id: 622,
                name: "1DP-1401",
                field: "CTD_1_DP_1401"
              }
            ]
          },
          {
            id: 63,
            name: "N₂ temp",
            field: "",
            children: [
              {
                id: 631,
                name: "1TE-1451",
                field: "CTD_RS485_1TIA_1451PV"
              }
            ]
          }
        ]
      },
      {
        id: 7,
        name: "REACTOR",
        field: "",
        children: [
          {
            id: 71,
            name: "Chip level",
            field: "",
            children: [
              {
                id: 711,
                name: "1LIC-1552",
                field: "CTD_RS485_1LIC_1552MV"
              },
              {
                id: 712,
                name: "LT-1551",
                field: "CTD_1_LT_1551"
              }
            ]
          },
          {
            id: 72,
            name: "N₂ flow",
            field: "",
            children: [
              {
                id: 721,
                name: "1FIC-1523",
                field: "CTD_RS485_1FIC_1523PV"
              }
            ]
          },
          {
            id: 73,
            name: "1RF-1500",
            field: "",
            children: [
              {
                id: 731,
                name: "",
                field: "CTD_RS485_1RF_1500HZ"
              },
              {
                id: 732,
                name: "",
                field: "CTD_1_1RF_1500_CAP"
              }
            ]
          },
          {
            id: 74,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 741,
                name: "1PT-1541",
                field: "CTD_1_PT_1541"
              },
              {
                id: 742,
                name: "1DP-1501",
                field: "CTD_1_DP_1501"
              },
              {
                id: 743,
                name: "1DP-1502",
                field: "CTD_1_DP_1502"
              },
              {
                id: 744,
                name: "1DP-1503",
                field: "CTD_1_DP_1503"
              }
            ]
          },
          {
            id: 75,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 751,
                name: "1TIC-1501",
                field: "CTD_RS485_1TIC_1501PV"
              },
              {
                id: 752,
                name: "1TIC-1502",
                field: "CTD_RS485_1TIC_1502PV"
              },
              {
                id: 753,
                name: "1TIC-1503",
                field: "CTD_RS485_1TIC_1503PV"
              },
              {
                id: 754,
                name: "1TE-1551",
                field: "CTD_1_TE_1551"
              },

              {
                id: 755,
                name: "1TE-1552",
                field: "CTD_1_TE_1552"
              },
              {
                id: 756,
                name: "1TE-1553",
                field: "CTD_1_TE_1553"
              },
              {
                id: 757,
                name: "1TE-1554",
                field: "CTD_1_TE_1554"
              },
              {
                id: 758,
                name: "1TE-1555",
                field: "CTD_1_TE_1555"
              },
              {
                id: 759,
                name: "1TE-1556",
                field: "CTD_1_TE_1556"
              },
              {
                id: 7510,
                name: "1TE-1557",
                field: "CTD_1_TE_1557"
              },
              {
                id: 7511,
                name: "1TE-1558",
                field: "CTD_1_TE_1558"
              },
              {
                id: 7512,
                name: "1TE-1559",
                field: "CTD_1_TE_1559"
              }
            ]
          }          
        ]
      },
      {
        id: 8,
        name: "PELLET COOLER",
        field: "",
        children: [
          {
            id: 81,
            name: "1RF-1610",
            field: "CTD_RS485_1RF_1610HZ"
          },
          {
            id: 82,
            name: "1M-1600",
            field: "",
            children: [
              {
                id: 821,
                name: "",
                field: "CTD_RS485_1M_1600AMP"
              },
              {
                id: 822,
                name: "",
                field: "CTD_RS485_1M_1600HZ"
              }
            ]
          },
          {
            id: 83,
            name: "1BL-1600",
            field: "",
            children: [
              {
                id: 831,
                name: "A",
                field: "CTD_RS485_1BL_1600AAMP"
              },
              {
                id: 832,
                name: "B",
                field: "CTD_RS485_1BL_1600BAMP"
              }
            ]
          },
          {
            id: 84,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 841,
                name: "1PT-1621",
                field: ""
              },
              {
                id: 842,
                name: "1DP-1601",
                field: ""
              },
              {
                id: 843,
                name: "1DP-1602",
                field: ""
              }
            ]
          },
          {
            id: 85,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 851,
                name: "1TE-1601",
                field: ""
              },
              {
                id: 852,
                name: "1TE-1652",
                field: ""
              }
            ]
          }
        ]
      },
      {
        id: 9,
        name: "GAS DRYING SYSTEM",
        field: "",
        children: [
          {
            id: 91,
            name: "N₂",
            field: "",
            children: [
              {
                id: 911,
                name: "FIA-1711",
                field: "CTD_1_FIT_1711"
              }
            ]
          },
          {
            id: 92,
            name: "IA",
            field: "",
            children: [
              {
                id: 921,
                name: "FIA-1715",
                field: "CTD_1_FIT_1715"
              },
              {
                id: 922,
                name: "1PC-1715",
                field: "CTD_1_PC_1715"
              },
              {
                id: 923,
                name: "",
                field: ""
              }
            ]
          },
          {
            id: 93,
            name: "1BL-1701",
            field: "",
            children: [
              {
                id: 931,
                name: "A",
                field: "CTD_RS485_1BL_1701AAMP"
              },
              {
                id: 932,
                name: "B",
                field: "CTD_RS485_1BL_1701BAMP"
              }
            ]
          },
          {
            id: 94,
            name: "N₂ press",
            field: "",
            children: [
              {
                id: 941,
                name: "1PT-1751",
                field: "CTD_1_PT_1751"
              }
            ]
          }
        ]
      },
      {
        id: 10,
        name: "GAS DRYING SYSTEM",
        field: "",
        children: [
          {
            id: 101,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 1011,
                name: "1DP-1701",
                field: "CTD_1_DP_1701"
              },
              {
                id: 1012,
                name: "1DP-1702",
                field: "CTD_1_DP_1702"
              },
              {
                id: 1013,
                name: "1DP-1703",
                field: "CTD_1_DP_1703"
              },
              {
                id: 1014,
                name: "1DP-1704",
                field: "CTD_1_DP_1704"
              }
            ]
          },
          {
            id: 102,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 1021,
                name: "1TE-1222",
                field: "CTD_1_TE_1222"
              },
              {
                id: 1022,
                name: "1TE-1721",
                field: "CTD_1_TE_1721"
              },
              {
                id: 1023,
                name: "1TE-1724",
                field: "CTD_1_TE_1724"
              },
              {
                id: 1024,
                name: "1TE-1728",
                field: "CTD_1_TE_1728"
              },
              {
                id: 1025,
                name: "1TE-1729",
                field: "CTD_1_TE_1729"
              },
              {
                id: 1026,
                name: "1TE-1731",
                field: "CTD_1_TE_1731"
              },
              {
                id: 1027,
                name: "1TE-1751",
                field: "CTD_1_TE_1751"
              },
              {
                id: 1028,
                name: "1TE-1771A",
                field: "CTD_1_TE_1731A"
              },
              {
                id: 1029,
                name: "1TE-1771B",
                field: "CTD_1_TE_1731B"
              },
              {
                id: 1030,
                name: "1TE-1791",
                field: "CTD_1_TE_1791"
              },
              {
                id: 1031,
                name: "1TE-1861a",
                field: "CTD_RS485_1TIA_1861aPV"
              },
              {
                id: 1032,
                name: "1TE-1862b",
                field: "CTD_RS485_1TIA_1861bPV"
              },
              {
                id: 1033,
                name: "1TE-1832",
                field: "CTD_1_TE_1832"
              },
              {
                id: 1034,
                name: "1PT-1805",
                field: "CTD_1_PT_1805"
              },
              {
                id: 1035,
                name: "1PT-1821",
                field: "CTD_1_PT_1821"
              },
              {
                id: 1036,
                name: "1PT-1831",
                field: "CTD_1_PT_1831"
              },
              {
                id: 1037,
                name: "1PT-1851",
                field: "CTD_1_PT_1851"
              }
            ]
          }
        ]
      },
      {
        id: 11,
        name: "CONVEYING",
        field: "",
        children: [
          {
            id: 111,
            name: "1T-1900",
            field: "",
            children: [
              {
                id: 1111,
                name: "1LT-1901",
                field: "CTD_1_LT_1901"
              }
            ]
          },
          {
            id: 112,
            name: "1T-1910",
            field: "",
            children: [
              {
                id: 1121,
                name: "1LT-1911",
                field: "CTD_1_LT_1911"
              }
            ]
          },
          {
            id: 113,
            name: "1BL-1920",
            field: "",
            children: [
              {
                id: 1131,
                name: "A/B",
                field: "CTD_RS485_1BL_1920AMP"                
              }              
            ]
          }
        ]
      }
    ],
    items2: [
      {
        id: 1,
        name: "Utility",
        field: "",
        children: [
          {
            id: "U-1",
            name: "N₂",
            field: "",
            children: [
              {
                id: "U-11",
                name: "1PT-8202",
                field: "CTD_2_PT_8202",
              },
            ],
          },
          {
            id: "U-2",
            name: "IA",
            field: "",
            children: [
              {
                id: 121,
                name: "1PT-8602",
                field: "CTD_2_PT_8602",
              },
            ],
          },
          {
            id: "U-3",
            name: "C.W",
            field: "",
            children: [
              {
                id: 131,
                name: "1PT-8302",
                field: "CTD_2_PT_8302",
              },
            ],
          },
        ],
      },
      {
        id: 2,
        name: "WET CHIP STORAGE SILO",
        field: "",
        children: [
          {
            id: 21,
            name: "T-1100",
            field: "",
            children: [
              {
                id: 211,
                name: "1LT-1101",
                field: "CTD_2_LT_1101",
              },
            ],
          },
          {
            id: 22,
            name: "T-1110",
            field: "",
            children: [
              {
                id: 221,
                name: "1LT-1111",
                field: "CTD_2_LT_1111",
              },
            ],
          },
        ],
      },
      {
        id: 3,
        name: "CRYSTALLIZE",
        field: "",
        children: [
          {
            id: 31,
            name: "1BL-1200",
            field: "",
            children: [
              {
                id: 311,
                name: "A",
                field: "CTD_2RS485_2BL_1200AAMP",
              },
              {
                id: 312,
                name: "B",
                field: "CTD_2RS485_2BL_1200BAMP",
              },
            ],
          },
          {
            id: 32,
            name: "1RF-1120",
          },
          {
            id: 33,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 331,
                name: "1PT-1221",
                field: "CTD_2_PT_1221",
              },
              {
                id: 332,
                name: "1DP-1201",
                field: "CTD_2_DP_1201",
              },
              {
                id: 333,
                name: "1DP-1202",
                field: "CTD_2_DP_1202",
              },
              {
                id: 334,
                name: "1DP-1203",
                field: "CTD_2_DP_1203",
              },
            ],
          },
          {
            id: 34,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 341,
                name: "1TE-1251",
                field: "CTD_2_TE_1251",
              },
              {
                id: 342,
                name: "1TE-1253",
                field: "CTD_2_TE_1253",
              },
              {
                id: 343,
                name: "1TE-1231",
                field: "CTD_2RS485_2TIA_1231PV",
              },
              {
                id: 344,
                name: "1TE-1232",
                field: "CTD_2_TE_1232",
              },
            ],
          },
        ],
      },
      {
        id: 4,
        name: "PRE-HEATER",
        field: "",
        children: [
          {
            id: 41,
            name: "Chip level",
            field: "",
            children: [
              {
                id: 411,
                name: "1LIC-1353",
                field: "CTD_2_LT_1353",
              },
            ],
          },
          {
            id: 42,
            name: "1BL-1300",
            field: "",
            children: [
              {
                id: 421,
                name: "A",
                field: "CTD_2RS485_2BL_1300AAMP",
              },
              {
                id: 422,
                name: "B",
                field: "CTD_2RS485_2BL_1300BAMP",
              },
            ],
          },
          {
            id: 43,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 431,
                name: "1PT-1351",
                field: "CTD_2_PT_1351",
              },
              {
                id: 432,
                name: "1DP-1301",
                field: "CTD_2_DP_1301",
              },
              {
                id: 433,
                name: "1DP-1302",
                field: "CTD_2_DP_1302",
              },
            ],
          },
          {
            id: 44,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 441,
                name: "1TE-1331",
                field: "CTD_2RS485_2TIA_1331PV",
              },
              {
                id: 442,
                name: "1TE-1353",
                field: "CTD_2_TE_1353",
              },
              {
                id: 443,
                name: "1TE-1354",
                field: "CTD_2_TE_1354",
              },
            ],
          },
        ],
      },
      {
        id: 5,
        name: "PRE-HEATER",
        field: "",
        children: [
          {
            id: 51,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 511,
                name: "1TE-1355",
                field: "CTD_2_TE_1355",
              },
              {
                id: 512,
                name: "1TE-1356",
                field: "CTD_2_TE_1356",
              },
              {
                id: 513,
                name: "1TE-1357",
                field: "CTD_2_TE_1357",
              },
              {
                id: 514,
                name: "1TE-1358",
                field: "CTD_2_TE_1358",
              },
              {
                id: 515,
                name: "1TE-1359",
                field: "CTD_2_TE_1359",
              },
            ],
          },
          {
            id: 52,
            name: "1M-1300",
            field: "2M-1300",
          },
        ],
      },
      {
        id: 6,
        name: "CONVEYING",
        field: "",
        children: [
          {
            id: 61,
            name: "1BL-1400",
            field: "",
            children: [
              {
                id: 611,
                name: "A",
                field: "CTD_2RS485_2BL_1400AAMP",
              },
              {
                id: 612,
                name: "B",
                field: "CTD_2RS485_2BL_1400BAMP",
              },
            ],
          },
          {
            id: 62,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 621,
                name: "1PT-1441",
                field: "CTD_2_PT_1441",
              },
              {
                id: 622,
                name: "1DP-1401",
                field: "CTD_2_DP_1401",
              },
            ],
          },
          {
            id: 63,
            name: "N₂ temp",
            field: "",
            children: [
              {
                id: 631,
                name: "1TE-1451",
                field: "CTD_2RS485_2TIA_1451PV",
              },
            ],
          },
        ],
      },
      {
        id: 7,
        name: "REACTOR",
        field: "",
        children: [
          {
            id: 71,
            name: "Chip level",
            field: "",
            children: [
              {
                id: 711,
                name: "1LIC-1552",
                field: "CTD_2RS485_2LIC_1552MV",
              },
              {
                id: 712,
                name: "LT-1551",
                field: "CTD_2_LT_1551",
              },
            ],
          },
          {
            id: 72,
            name: "N₂ flow",
            field: "",
            children: [
              {
                id: 721,
                name: "1FIC-1523",
                field: "CTD_2RS485_2FIC_1523PV",
              },
            ],
          },
          {
            id: 73,
            name: "1RF-1500",
            field: "",
            children: [
              {
                id: 731,
                name: "",
                field: "CTD_2RS485_2RF_1500HZ",
              },
              {
                id: 732,
                name: "",
                field: "CTD_2_1RF_1500_CAP",
              },
            ],
          },
          {
            id: 74,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 741,
                name: "1PT-1541",
                field: "CTD_2_PT_1541",
              },
              {
                id: 742,
                name: "1DP-1501",
                field: "CTD_2_DP_1501",
              },
              {
                id: 743,
                name: "1DP-1502",
                field: "CTD_2_DP_1502",
              },
              {
                id: 744,
                name: "1DP-1503",
                field: "CTD_2_DP_1503",
              },
            ],
          },
          {
            id: 75,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 751,
                name: "1TIC-1501",
                field: "CTD_2RS485_2TIC_1501PV",
              },
              {
                id: 752,
                name: "1TIC-1502",
                field: "CTD_2RS485_2TIC_1502PV",
              },
              {
                id: 753,
                name: "1TIC-1503",
                field: "CTD_2RS485_2TIC_1503PV",
              },
              {
                id: 754,
                name: "1TE-1551",
                field: "CTD_2_TE_1551",
              },

              {
                id: 755,
                name: "1TE-1552",
                field: "CTD_2_TE_1552",
              },
              {
                id: 756,
                name: "1TE-1553",
                field: "CTD_2_TE_1553",
              },
              {
                id: 757,
                name: "1TE-1554",
                field: "CTD_2_TE_1554",
              },
              {
                id: 758,
                name: "1TE-1555",
                field: "CTD_2_TE_1555",
              },
              {
                id: 759,
                name: "1TE-1556",
                field: "CTD_2_TE_1556",
              },
              {
                id: 7510,
                name: "1TE-1557",
                field: "CTD_2_TE_1557",
              },
              {
                id: 7511,
                name: "1TE-1558",
                field: "CTD_2_TE_1558",
              },
              {
                id: 7512,
                name: "1TE-1559",
                field: "CTD_2_TE_1559",
              },
            ],
          },
        ],
      },
      {
        id: 8,
        name: "PELLET COOLER",
        field: "",
        children: [
          {
            id: 81,
            name: "1RF-1610",
            field: "CTD_2RS485_2RF_1610HZ",
          },
          {
            id: 82,
            name: "1M-1600",
            field: "",
            children: [
              {
                id: 821,
                name: "",
                field: "CTD_2RS485_2M_1600AMP",
              },
              {
                id: 822,
                name: "",
                field: "CTD_2RS485_2M_1600HZ",
              },
            ],
          },
          {
            id: 83,
            name: "1BL-1600",
            field: "",
            children: [
              {
                id: 831,
                name: "A",
                field: "CTD_2RS485_2BL_1600AAMP",
              },
              {
                id: 832,
                name: "B",
                field: "CTD_2RS485_2BL_1600BAMP",
              },
            ],
          },
          {
            id: 84,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 841,
                name: "1PT-1621",
                field: "CTD_2_PT_1621",
              },
              {
                id: 842,
                name: "1DP-1601",
                field: "CTD_2_DP_1601",
              },
              {
                id: 843,
                name: "1DP-1602",
                field: "CTD_2_DP_1602",
              },
            ],
          },
          {
            id: 85,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 851,
                name: "1TE-1601",
                field: "CTD_2_TE_1601",
              },
              {
                id: 852,
                name: "1TE-1652",
                field: "CTD_2_TE_1652",
              },
            ],
          },
        ],
      },
      {
        id: 9,
        name: "GAS DRYING SYSTEM",
        field: "",
        children: [
          {
            id: 91,
            name: "N₂",
            field: "",
            children: [
              {
                id: 911,
                name: "FIA-1711",
                field: "CTD_2_FIT_1711",
              },
            ],
          },
          {
            id: 92,
            name: "IA",
            field: "",
            children: [
              {
                id: 921,
                name: "FIA-1715",
                field: "CTD_2_FIT_1715",
              },
              {
                id: 922,
                name: "1PC-1715",
                field: "CTD_2_PC_1715",
              },
              {
                id: 923,
                name: "",
                field: "",
              },
            ],
          },
          {
            id: 93,
            name: "1BL-1701",
            field: "",
            children: [
              {
                id: 931,
                name: "A",
                field: "CTD_2RS485_2BL_1701AAMP",
              },
              {
                id: 932,
                name: "B",
                field: "CTD_2RS485_2BL_1701BAMP",
              },
            ],
          },
          {
            id: 94,
            name: "N₂ press",
            field: "",
            children: [
              {
                id: 941,
                name: "1PT-1751",
                field: "CTD_2_PT_1751",
              },
            ],
          },
        ],
      },
      {
        id: 10,
        name: "GAS DRYING SYSTEM",
        field: "",
        children: [
          {
            id: 101,
            name: "N₂ pressure",
            field: "",
            children: [
              {
                id: 1011,
                name: "1DP-1701",
                field: "CTD_2_DP_1701",
              },
              {
                id: 1012,
                name: "1DP-1702",
                field: "CTD_2_DP_1702",
              },
              {
                id: 1013,
                name: "1DP-1703",
                field: "CTD_2_DP_1703",
              },
              {
                id: 1014,
                name: "1DP-1704",
                field: "CTD_2_DP_1704",
              },
            ],
          },
          {
            id: 102,
            name: "N₂ temperature",
            field: "",
            children: [
              {
                id: 1021,
                name: "1TE-1222",
                field: "CTD_2_TE_1222",
              },
              {
                id: 1022,
                name: "1TE-1721",
                field: "CTD_2_TE_1721",
              },
              {
                id: 1023,
                name: "1TE-1724",
                field: "CTD_2_TE_1724",
              },
              {
                id: 1024,
                name: "1TE-1728",
                field: "CTD_2_TE_1728",
              },
              {
                id: 1025,
                name: "1TE-1729",
                field: "CTD_2_TE_1729",
              },
              {
                id: 1026,
                name: "1TE-1731",
                field: "CTD_2_TE_1731",
              },
              {
                id: 1027,
                name: "1TE-1751",
                field: "CTD_2_TE_1751",
              },
              {
                id: 1028,
                name: "1TE-1771A",
                field: "CTD_2_TE_1731A",
              },
              {
                id: 1029,
                name: "1TE-1771B",
                field: "CTD_2_TE_1731B",
              },
              {
                id: 1030,
                name: "1TE-1791",
                field: "CTD_2_TE_1791",
              },
              {
                id: 1031,
                name: "1TE-1861a",
                field: "CTD_2RS485_2TIA_1861aPV",
              },
              {
                id: 1032,
                name: "1TE-1862b",
                field: "CTD_2RS485_2TIA_1861bPV",
              },
              {
                id: 1033,
                name: "1TE-1832",
                field: "CTD_2_TE_1832",
              },
              {
                id: 1034,
                name: "1PT-1805",
                field: "CTD_2_PT_1805",
              },
              {
                id: 1035,
                name: "1PT-1821",
                field: "CTD_2_PT_1821",
              },
              {
                id: 1036,
                name: "1PT-1831",
                field: "CTD_2_PT_1831",
              },
              {
                id: 1037,
                name: "1PT-1851",
                field: "CTD_2_PT_1851",
              },
            ],
          },
        ],
      },
      {
        id: 11,
        name: "CONVEYING",
        field: "",
        children: [
          {
            id: 111,
            name: "1T-1900",
            field: "",
            children: [
              {
                id: 1111,
                name: "1LT-1901",
                field: "CTD_2_LT_1901",
              },
            ],
          },
          {
            id: 112,
            name: "1T-1910",
            field: "",
            children: [
              {
                id: 1121,
                name: "1LT-1911",
                field: "CTD_2_LT_1911",
              },
            ],
          },
          {
            id: 113,
            name: "1BL-1920",
            field: "",
            children: [
              {
                id: 1131,
                name: "A/B",
                field: "CTD_2RS485_2BL_1920AMP",
              },
            ],
          },
        ],
      },
    ],

    keysArr: [],
    tag: "",
    time: "",
    ctd_data:[],
    page: 1,
    page_length: 10,
    limit: 50,
    full_limit: 0,

    strTags: ""
  }),

  async created() {
    this.setDate();
    // this.onSetHeader();
    let reportjs = require("./js/medf050.js");
    if(!!reportjs) {
      Object.assign(this, reportjs.default);
    }
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    treeViewHeight() {
      return this._calculateHeight(this.parentLayoutHeight, 85);
    },
    grdHeader() {
      return [
        {
          field: "item",
          width: 150,
          title: this.$t("item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },

        {
          field: "CTD_1_PT_8202",
          width: 100,
          title: this.$t("1PT-8202"),          
          group1: this.$t("utility"),
          group2: "N₂",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_8602",
          width: 100,
          title: this.$t("1PT-8602"),          
          group1: this.$t("utility"),
          group2: "IA",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_8302",
          width: 100,
          title: this.$t("1PT-8302"),          
          group1: this.$t("utility"),
          group2: "C.W",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_1_LT_1101",
          width: 100,
          title: this.$t("1LT-1101"),          
          group1: this.$t("wet_chip_storage_silo"),
          group2: "T-1100",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_LT_1111",
          width: 100,
          title: this.$t("1LT-1111"),          
          group1: this.$t("wet_chip_storage_silo"),
          group2: "T-1110",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_RS485_1BL_1200AAMP",
          width: 100,
          title: this.$t("A"),          
          group1: this.$t("crystallize"),
          group2: "1BL-1200",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1200BAMP",
          width: 100,
          title: this.$t("B"),          
          group1: this.$t("crystallize"),
          group2: "1BL-1200",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_RF_1120R",
          width: 100,
          title: "",          
          group1: this.$t("crystallize"),
          group2: "1RF-1120",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1221",
          width: 100,
          title: this.$t("1PT-1221"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1201",
          width: 100,
          title: this.$t("1DP-1201"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1202",
          width: 100,
          title: this.$t("1DP-1202"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1203",
          width: 100,
          title: this.$t("1DP-1203"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1251",
          width: 100,
          title: this.$t("1TE-1251"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1253",
          width: 100,
          title: this.$t("1TE-1253"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIA_1231PV",
          width: 100,
          title: this.$t("1TE-1231"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1232",
          width: 100,
          title: this.$t("1TE-1232"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        
        {
          field: "CTD_1_LT_1353",
          width: 100,
          title: this.$t("1LIC-1353"),
          group1: this.$t("pre_heater"),
          group2: this.$t("chip_level"),
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1300AAMP",
          width: 100,
          title: this.$t("A"),
          group1: this.$t("pre_heater"),
          group2: "1BL-1300",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1300BAMP",
          width: 100,
          title: this.$t("B"),
          group1: this.$t("pre_heater"),
          group2: "1BL-1300",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1351",
          width: 100,
          title: this.$t("1PT-1351"),
          group1: this.$t("pre_heater"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1301",
          width: 100,
          title: this.$t("1DP-1301"),
          group1: this.$t("pre_heater"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1302",
          width: 100,
          title: this.$t("1DP-1302"),
          group1: this.$t("pre_heater"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIA_1331PV",
          width: 100,
          title: this.$t("1TE-1331"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1353",
          width: 100,
          title: this.$t("1TE-1353"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1354",
          width: 100,
          title: this.$t("1TE-1354"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1355",
          width: 100,
          title: this.$t("1TE-1355"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1356",
          width: 100,
          title: this.$t("1TE-1356"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1357",
          width: 100,
          title: this.$t("1TE-1357"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1358",
          width: 100,
          title: this.$t("1TE-1358"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1359",
          width: 100,
          title: this.$t("1TE-1359"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1M_1300HZ",
          width: 100,
          title: "",
          group1: this.$t("pre_heater"),
          group2: "1M-1300",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_RS485_1BL_1400AAMP",
          width: 100,
          title: this.$t("A"),
          group1: this.$t("conveying"),
          group2: "1BL-1400",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1400BAMP",
          width: 100,
          title: this.$t("B"),
          group1: this.$t("conveying"),
          group2: "1BL-1400",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1441",
          width: 100,
          title: this.$t("1PT-1441"),
          group1: this.$t("conveying"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1401",
          width: 100,
          title: this.$t("1DP-1401"),
          group1: this.$t("conveying"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIA_1451PV",
          width: 100,
          title: this.$t("1TE-1451"),
          group1: this.$t("conveying"),
          group2: "N₂ temp",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_RS485_1LIC_1552MV",
          width: 100,
          title: this.$t("1LIC-1552"),
          group1: this.$t("reactor"),
          group2: this.$t("chip_level"),
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_LT_1551",
          width: 100,
          title: this.$t("LT-1551"),
          group1: this.$t("reactor"),
          group2: this.$t("chip_level"),
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1FIC_1523PV",
          width: 100,
          title: this.$t("1FIC-1523"),
          group1: this.$t("reactor"),
          group2: "N₂ flow",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1RF_1500HZ",
          width: 100,
          title: "",
          group1: this.$t("reactor"),
          group2: "1RF-1500",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_1RF_1500_CAP",
          width: 100,
          title: "",
          group1: this.$t("reactor"),
          group2: "1RF-1500",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1541",
          width: 100,
          title: this.$t("1PT-1541"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1501",
          width: 100,
          title: this.$t("1DP-1501"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1502",
          width: 100,
          title: this.$t("1DP-1502"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1503",
          width: 100,
          title: this.$t("1DP-1503"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIC_1501PV",
          width: 100,
          title: this.$t("1TIC-1501"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIC_1502PV",
          width: 100,
          title: this.$t("1TIC-1502"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIC_1503PV",
          width: 100,
          title: this.$t("1TIC-1503"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1551",
          width: 100,
          title: this.$t("1TE-1551"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1552",
          width: 100,
          title: this.$t("1TE-1552"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1553",
          width: 100,
          title: this.$t("1TE-1553"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1554",
          width: 100,
          title: this.$t("1TE-1554"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1555",
          width: 100,
          title: this.$t("1TE-1555"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1556",
          width: 100,
          title: this.$t("1TE-1556"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1557",
          width: 100,
          title: this.$t("1TE-1557"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1558",
          width: 100,
          title: this.$t("1TE-1558"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1559",
          width: 100,
          title: this.$t("1TE-1559"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_RS485_1RF_1610HZ",
          width: 100,
          title: "",
          group1: this.$t("pellet_cooler"),
          group2: "1RF-1610",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1M_1600AMP",
          width: 100,
          title: "",
          group1: this.$t("pellet_cooler"),
          group2: "1M-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1M_1600HZ",
          width: 100,
          title: "",
          group1: this.$t("pellet_cooler"),
          group2: "1M-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1600AAMP",
          width: 100,
          title: this.$t("A"),
          group1: this.$t("pellet_cooler"),
          group2: "1BL-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1600BAMP",
          width: 100,
          title: this.$t("B"),
          group1: this.$t("pellet_cooler"),
          group2: "1BL-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1621",
          width: 100,
          title: this.$t("1PT-1621"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1601",
          width: 100,
          title: this.$t("1DP-1601"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1602",
          width: 100,
          title: this.$t("1DP-1602"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1601",
          width: 100,
          title: this.$t("1TE-1601"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1652",
          width: 100,
          title: this.$t("1TE-1652"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_1_FIT_1711",
          width: 100,
          title: this.$t("FIA-1711"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_FIT_1715",
          width: 100,
          title: this.$t("FIA-1715"),
          group1: this.$t("gas_drying_system"),
          group2: "IA",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PC_1715",
          width: 100,
          title: this.$t("1PC-1715"),
          group1: this.$t("gas_drying_system"),
          group2: "IA",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1701AAMP",
          width: 100,
          title: this.$t("A"),
          group1: this.$t("gas_drying_system"),
          group2: "1BL-1701",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1701BAMP",
          width: 100,
          title: this.$t("B"),
          group1: this.$t("gas_drying_system"),
          group2: "1BL-1701",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1751",
          width: 100,
          title: this.$t("1PT-1751"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ press",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1701",
          width: 100,
          title: this.$t("1DP-1701"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1702",
          width: 100,
          title: this.$t("1DP-1702"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1703",
          width: 100,
          title: this.$t("1DP-1703"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_DP_1704",
          width: 100,
          title: this.$t("1DP-1704"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1222",
          width: 100,
          title: this.$t("1TE-1222"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1721",
          width: 100,
          title: this.$t("1TE-1721"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1724",
          width: 100,
          title: this.$t("1TE-1724"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1728",
          width: 100,
          title: this.$t("1TE-1728"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1729",
          width: 100,
          title: this.$t("1TE-1729"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1731",
          width: 100,
          title: this.$t("1TE-1731"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1751",
          width: 100,
          title: this.$t("1TE-1751"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "1TE-CTD_1_TE_1731A",
          width: 100,
          title: this.$t("1TE-1771A"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "1TE-CTD_1_TE_1731B",
          width: 100,
          title: this.$t("1TE-1771B"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1791",
          width: 100,
          title: this.$t("1TE-1791"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIA_1861aPV",
          width: 100,
          title: this.$t("1TE-1861a"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1TIA_1861bPV",
          width: 100,
          title: this.$t("1TE-1862b"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_TE_1832",
          width: 100,
          title: this.$t("1TE-1832"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1805",
          width: 100,
          title: this.$t("1PT-1805"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1821",
          width: 100,
          title: this.$t("1PT-1821"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1831",
          width: 100,
          title: this.$t("1PT-1831"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_PT_1851",
          width: 100,
          title: this.$t("1PT-1851"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_1_LT_1901",
          width: 100,
          title: this.$t("1LT-1901"),
          group1: this.$t("conveying"),
          group2: "1T-1900",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_LT_1911",
          width: 100,
          title: this.$t("1LT-1911"),
          group1: this.$t("conveying"),
          group2: "1T-1910",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1920AMP",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("conveying"),
          group2: "1BL-1920",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_RS485_1BL_1920HZ",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("conveying"),
          group2: "1BL-1920",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        }
      ];
    },
    grdHeader2() {
      return [
        {
          field: "item",
          width: 150,
          title: this.$t("item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },

        {
          field: "CTD_2_PT_8202",
          width: 100,
          title: this.$t("2PT-8202"),          
          group1: this.$t("utility"),
          group2: "N₂",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_8602",
          width: 100,
          title: this.$t("2PT-8602"),          
          group1: this.$t("utility"),
          group2: "IA",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_8302",
          width: 100,
          title: this.$t("2PT-8302"),          
          group1: this.$t("utility"),
          group2: "C.W",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_2_LT_1101",
          width: 100,
          title: this.$t("2LT-1101"),          
          group1: this.$t("wet_chip_storage_silo"),
          group2: "T-1100",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_LT_1111",
          width: 100,
          title: this.$t("2LT-1111"),          
          group1: this.$t("wet_chip_storage_silo"),
          group2: "T-1110",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_2RS485_2BL_1200AAMP",
          width: 100,
          title: this.$t("A/B"),          
          group1: this.$t("crystallize"),
          group2: "2BL-1200",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_RF_1120R",
          width: 100,
          title: "",          
          group1: this.$t("crystallize"),
          group2: "2RF-1120",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1221",
          width: 100,
          title: this.$t("2PT-1221"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1201",
          width: 100,
          title: this.$t("2DP-1201"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1202",
          width: 100,
          title: this.$t("2DP-1202"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1203",
          width: 100,
          title: this.$t("2DP-1203"),
          group1: this.$t("crystallize"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1251",
          width: 100,
          title: this.$t("2TE-1251"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1253",
          width: 100,
          title: this.$t("2TE-1253"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2TE_1231B",
          width: 100,
          title: this.$t("2TE-1231"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1232",
          width: 100,
          title: this.$t("2TE-1232"),
          group1: this.$t("crystallize"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "2LIC-1353", //
          width: 100,
          title: this.$t("2LIC-1353"),
          group1: this.$t("pre_heater"),
          group2: this.$t("chip_level"),
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2BL_1300BAMP",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("pre_heater"),
          group2: "2BL-1300",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1351",
          width: 100,
          title: this.$t("2PT-1351"),
          group1: this.$t("pre_heater"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1301",
          width: 100,
          title: this.$t("2DP-1301"),
          group1: this.$t("pre_heater"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1302",
          width: 100,
          title: this.$t("2DP-1302"),
          group1: this.$t("pre_heater"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2TE_1331B",
          width: 100,
          title: this.$t("2TE-1331"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1353",
          width: 100,
          title: this.$t("2TE-1353"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1354",
          width: 100,
          title: this.$t("2TE-1354"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1355",
          width: 100,
          title: this.$t("2TE-1355"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1356",
          width: 100,
          title: this.$t("2TE-1356"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1357",
          width: 100,
          title: this.$t("2TE-1357"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1358",
          width: 100,
          title: this.$t("2TE-1358"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1359",
          width: 100,
          title: this.$t("2TE-1359"),
          group1: this.$t("pre_heater"),
          group2: "N₂ temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2M_1300HZ",
          width: 100,
          title: "",
          group1: this.$t("pre_heater"),
          group2: "2M-1300",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_2RS485_2BL_1400BAMP",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("conveying"),
          group2: "2BL-1400",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1441",
          width: 100,
          title: this.$t("2PT-1441"),
          group1: this.$t("conveying"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1401",
          width: 100,
          title: this.$t("2DP-1401"),
          group1: this.$t("conveying"),
          group2: "N₂ pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2TE-1451", //
          width: 100,
          title: this.$t("2TE-1451"),
          group1: this.$t("conveying"),
          group2: "N₂ temp",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_2RS485_2LIC_1552MV",
          width: 100,
          title: this.$t("2LIC-1552"),
          group1: this.$t("reactor"),
          group2: this.$t("chip_level"),
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_LT_1551",
          width: 100,
          title: this.$t("LT-1551"),
          group1: this.$t("reactor"),
          group2: this.$t("chip_level"),
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2FIC-1523", //
          width: 100,
          title: this.$t("2FIC-1523"),
          group1: this.$t("reactor"),
          group2: "N₂ flow",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2RF_1500HZ",
          width: 100,
          title: "",
          group1: this.$t("reactor"),
          group2: "2RF-1500",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2RF-1500", //
          width: 100,
          title: "",
          group1: this.$t("reactor"),
          group2: "2RF-1500",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1541",
          width: 100,
          title: this.$t("2PT-1541"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1501",
          width: 100,
          title: this.$t("2DP-1501"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1502",
          width: 100,
          title: this.$t("2DP-1502"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1503",
          width: 100,
          title: this.$t("2DP-1503"),
          group1: this.$t("reactor"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2TIC_1501PV",
          width: 100,
          title: this.$t("2TIC-1501"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2TIC_1502PV",
          width: 100,
          title: this.$t("2TIC-1502"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2TIC_1503PV",
          width: 100,
          title: this.$t("2TIC-1503"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1551",
          width: 100,
          title: this.$t("2TE-1551"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1552",
          width: 100,
          title: this.$t("2TE-1552"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1553",
          width: 100,
          title: this.$t("2TE-1553"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1554",
          width: 100,
          title: this.$t("2TE-1554"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1555",
          width: 100,
          title: this.$t("2TE-1555"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1556",
          width: 100,
          title: this.$t("2TE-1556"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1557",
          width: 100,
          title: this.$t("2TE-1557"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1558",
          width: 100,
          title: this.$t("2TE-1558"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1559",
          width: 100,
          title: this.$t("2TE-1559"),
          group1: this.$t("reactor"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_2RS485_2RF_1610HZ",
          width: 100,
          title: "",
          group1: this.$t("pellet_cooler"),
          group2: "2RF-1610",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2M_1600AMP",
          width: 100,
          title: "",
          group1: this.$t("pellet_cooler"),
          group2: "2M-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2M_1600HZ",
          width: 100,
          title: "",
          group1: this.$t("pellet_cooler"),
          group2: "2M-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2BL_1600AAMP",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("pellet_cooler"),
          group2: "2BL-1600",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1621",
          width: 100,
          title: this.$t("2PT-1621"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1601",
          width: 100,
          title: this.$t("2DP-1601"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1602",
          width: 100,
          title: this.$t("2DP-1602"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1601",
          width: 100,
          title: this.$t("2TE-1601"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1652",
          width: 100,
          title: this.$t("2TE-1652"),
          group1: this.$t("pellet_cooler"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "FIA-171", //
          width: 100,
          title: this.$t("FIA-1711"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_1_FIT_1715",
          width: 100,
          title: this.$t("FIA-1715"),
          group1: this.$t("gas_drying_system"),
          group2: "IA",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PC_1715",
          width: 100,
          title: this.$t("2PC-1715"),
          group1: this.$t("gas_drying_system"),
          group2: "IA",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2BL_1701AAMP",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("gas_drying_system"),
          group2: "2BL-1701",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1751",
          width: 100,
          title: this.$t("2PT-1751"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ press",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1701",
          width: 100,
          title: this.$t("2DP-1701"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1702",
          width: 100,
          title: this.$t("2DP-1702"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1703",
          width: 100,
          title: this.$t("2DP-1703"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_DP_1704",
          width: 100,
          title: this.$t("2DP-1704"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Pressure",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1222",
          width: 100,
          title: this.$t("2TE-1222"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1721",
          width: 100,
          title: this.$t("2TE-1721"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1724",
          width: 100,
          title: this.$t("2TE-1724"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1728",
          width: 100,
          title: this.$t("2TE-1728"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1729",
          width: 100,
          title: this.$t("2TE-1729"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1731",
          width: 100,
          title: this.$t("2TE-1731"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1751",
          width: 100,
          title: this.$t("2TE-17511"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2TE-1771", //
          width: 100,
          title: this.$t("2TE-1771"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1791",
          width: 100,
          title: this.$t("2TE-1791"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2TE-1861a", //
          width: 100,
          title: this.$t("2TE-1861a"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2TE-1862b", //
          width: 100,
          title: this.$t("2TE-1862b"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_TE_1832",
          width: 100,
          title: this.$t("2TE-1832"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1805",
          width: 100,
          title: this.$t("2PT-1805"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1821",
          width: 100,
          title: this.$t("2PT-1821"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1831",
          width: 100,
          title: this.$t("2PT-1831"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2_PT_1851",
          width: 100,
          title: this.$t("2PT-1851"),
          group1: this.$t("gas_drying_system"),
          group2: "N₂ Temperature",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },

        {
          field: "CTD_2_LT_1901",
          width: 100,
          title: this.$t("2LT-1901"),
          group1: this.$t("conveying"),
          group2: "1T-1900",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "2LT-1911", //
          width: 100,
          title: this.$t("2LT-1911"),
          group1: this.$t("conveying"),
          group2: "1T-1910",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2BL_1920AMP",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("conveying"),
          group2: "2BL-1920",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        },
        {
          field: "CTD_2RS485_2BL_1920HZ",
          width: 100,
          title: this.$t("A/B"),
          group1: this.$t("conveying"),
          group2: "2BL-1920",
          alignment: "center",
          type: "number",
          visible: false,
          formatFloat: 2
        }
      ];
    },
    dataTags() {
      const myDataTags = this.selectedFactory === 1 ? this.data_tags : this.data_tags2
      var result = [];
      const tags = Object.entries(myDataTags)
      tags.forEach(item => {
        result.push({
          id: item[0],
          name: item[1],
          table_name: "POP_SCADA_TAG_UPDATE"
        })
      })
      return result;
    },
    uomTags() {
      const myData = this.selectedFactory === 1 ? this.data : this.data2
      var result = [];
      const tags = Object.entries(_.omit(myData[0], "item"));
      tags.forEach(item => {
        result.push({
          id: item[0],
          uom: item[1]
        })
      })      
      return result;
    } 
  },

  watch: {
    selectedFactory() {
      /* if (this.selectedFactory == 1) {
        this.onSetHeader();
      } else {
        this.onSetHeader2();
      } */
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
    async page () {
      await this.onSearch();
    },
  },

  methods: {
    onDblClickCell(cell) {
      //console.log(cell)
      this.tag = cell.column.datafield;
      this.time = cell.data["item"];      
      if (this.tag != undefined && this.tag != "") {
        this.$refs.refChart.dialogIsShow = true;
      }
    },
    async onSearch() {
      let loading = this.$refs.grdFactors.getControl();
      loading.showloadelement();

      await this.getPagesCount();

      this.ctd_data = [];

      let tagStr = "";
      const myDataTags = this.selectedFactory === 1 ? this.data_tags : this.data_tags2;
      const myData = this.selectedFactory === 1 ? this.data : this.data2;
      for (const key in myDataTags) {
        if (myDataTags.hasOwnProperty.call(myDataTags, key)) {
          const e = myDataTags[key];
          if (e != "") {
            tagStr = e + "," + tagStr;
          }
        }
      }
      const ctd_history_data = await this._callProcedure(
        "mes_sel_meyn140_ctd_history",
        [ 1, this.full_limit, tagStr, this.dt_to, this.dt_from ]
      );
      
      this.ctd_data.push(ctd_history_data);
      
      let _tempArray = [];
      if (this.ctd_data.length > 0) {
        this.ctd_data.map((e) => {
          e.forEach((x) => {
            let newarray = e.filter((date) => date.crt_dt == x.crt_dt);
            if (newarray.length > 1) {
              _tempArray.push(newarray[1]);
            } else {
              _tempArray.push(x);
            }
          });
        });
      }
      let ctd_data_array = [];
      ctd_data_array.push(myData[0]);
      _tempArray = _.sortBy(_tempArray, "crt_dt").reverse();
      _tempArray.forEach((e) => {
        switch (this.average_by) {
          case "min":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:mm');
            break;
          case "hour":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:00');
            break;
          case "day":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM-DD');
            break;
          case "month":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM');
            break;        
          default:
            break;
        }
        
        for (const key in myDataTags) {
          if(e.hasOwnProperty(key)) {
            if(e[key]) {              
              if (typeof e[key] == "string") {
                e[key] = parseFloat(e[key].replace(/[""]/g, ""));
              } else {
                e[key] = e[key];
              }
            } else {
              e[key] = "";
            }
          }          
        }
        ctd_data_array.push(e);
      });
      const arrayUniqueByKey = [...new Map(ctd_data_array.map((item) => [item["item"], item])).values()];
      this.$refs.grdFactors.setDataSource(arrayUniqueByKey);
      loading.hideloadelement();
    },
    async getPagesCount() {
      const pageCount = await this._callProcedure("mes_sel_meyn140_ctd_page_count", [this.dt_to, this.dt_from]);
      this.full_limit = pageCount[0]["page_count"];
      if (this.average_by != "min") {
        this.limit = pageCount[0]["page_count"];
      }      
      if (pageCount[0]["page_count"] > 0) {
        this.page_length = Math.floor(pageCount[0]["page_count"] / this.limit);
      }
    },
    tagObjGen(valueObj, date) {
      let tagArr = [];
      if (this.selectedFactory == 1) {
        tagArr = [
          "Program-P01_System_Line_Out_Master_Ramped_Speed",
          "Program-P01_System_calc_total_stretch",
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
          "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_A",
          "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_B",
          "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_A",
          "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_B",
          "Program-P81_Dip_Tank_1_ai_eba_pct",
          "Program-P81_Dip_Tank_1_ai_ebb_pct",
          "Program-P82_Dip_Tank_2_ai_eba_pct",
          "Program-P82_Dip_Tank_2_ai_ebb_pct",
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
          "Program-P12_Oven_1_Upper_ai_recirc_pct",
          "Program-P22_Oven_2_Upper_ai_recirc_pct",
          "Program-P32_Oven_3_Upper_ai_recirc_pct",
          "Program-P42_Oven_4_Upper_ai_recirc_pct",
          "Program-P52_Oven_5_Upper_ai_recirc_pct",
          "Program-P11_Oven_1_Lower_ai_recirc_pct",
          "Program-P21_Oven_2_Lower_ai_recirc_pct",
          "Program-P31_Oven_3_Lower_ai_recirc_pct",
          "Program-P41_Oven_4_Lower_ai_recirc_pct",
          "Program-P51_Oven_5_Lower_ai_recirc_pct",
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
        ];
      } else {
        tagArr = [
          "Program-P01_System_Line_Out_Master_Ramped_Speed",
          "Program-P01_System_calc_total_stretch",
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
          "Program-P81_Dip_Tank_1_ai_vac_prs_A",
          "Program-P81_Dip_Tank_1_ai_vac_prs_B",
          "Program-P82_Dip_Tank_2_ai_vac_prs_A",
          "Program-P82_Dip_Tank_2_ai_vac_prs_B",
          "Program-P81_Dip_Tank_1_ai_eba_pct",
          "Program-P81_Dip_Tank_1_ai_ebb_pct",
          "Program-P82_Dip_Tank_2_ai_eba_pct",
          "Program-P82_Dip_Tank_2_ai_ebb_pct",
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
          "T000_IO_Spreader-I1_DATA[10]",
          "T000_IO_Spreader-I1_Data[30]",
          "T000_IO_Spreader-I1_Data[50]",
          "T000_IO_Spreader-I1_Data[70]",
          "T000_IO_Spreader-I1_Data[110]",
          "T000_IO_Spreader-I1_Data[130]",
          "T000_IO_Spreader-I1_Data[150]",
          "T000_IO_Spreader-I1_Data[170]",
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
          "Program-P52_Oven_1_Upper_ai_recirc_pct",
          "Program-P57_Oven_2_Upper_ai_recirc_pct",
          "Program-P62_Oven_3_Upper_ai_recirc_pct",
          "Program-P67_Oven_4_Upper_ai_recirc_pct",
          "Program-P72_Oven_5_Upper_ai_recirc_pct",
          "Program-P51_Oven_1_Lower_ai_recirc_pct",
          "Program-P56_Oven_2_Lower_ai_recirc_pct",
          "Program-P61_Oven_3_Lower_ai_recirc_pct",
          "Program-P66_Oven_4_Lower_ai_recirc_pct",
          "Program-P71_Oven_5_Lower_ai_recirc_pct",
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
        ];
      }
      let obj = {};
      //obj["DATE_TIME"]=moment(moment(date,'YYYYMMDDHHmmss').format()).format("YYYY-MM-DD HH:mm");
      obj["DATE_TIME"] = date.substring(0, date.length - 2);
      tagArr.forEach((e) => {
        obj[e] = parseFloat(valueObj[e]);
      });
      return obj;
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
          visible: false,
          formatFloat: 2,
          group1: this.$t("시간"),
        },
        {
          field: "item2",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("거래선"),
        },
        {
          field: "item3",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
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
          title: this.$t("%"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("total_stretch"),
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
          field: "Program-P81_Dip_Tank_1_ai_vac_prs_A",
          title: this.$t("1dip_vacuum_a"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_vac_prs_B",
          title: this.$t("1dip_vacuum_b"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_vac_prs_A",
          title: this.$t("2dip_vacuum_a"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_vac_prs_B",
          title: this.$t("2dip_vacuum_b"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_pct",
          title: this.$t("1dip_vacuum_motor_a_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_ebb_pct",
          title: this.$t("1dip_vacuum_motor_b_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_eba_pct",
          title: this.$t("2dip_vacuum_motor_a_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_pct",
          title: this.$t("2dip_vacuum_motor_b_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },

        {
          field: "T000_IO_Spreader-I1_Data[110]",
          title: this.$t("high_tension_d1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-I1_Data[130]",
          title: this.$t("high_tension_d2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-I1_Data[150]",
          title: this.$t("high_tension_d3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-I1_Data[170]",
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
        {
          field: "T000_IO_Spreader-I1_DATA[10]",
          title: this.$t("low_tension_c1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-I1_Data[30]",
          title: this.$t("low_tension_c2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-I1_Data[50]",
          title: this.$t("low_tension_c3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
        {
          field: "T000_IO_Spreader-I1_Data[70]",
          title: this.$t("low_tension_c4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("width"),
        },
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
        {
          field: "Program-P52_Oven_1_Upper_ai_recirc_pct",
          title: this.$t("oven1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P57_Oven_2_Upper_ai_recirc_pct",
          title: this.$t("oven2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P62_Oven_3_Upper_ai_recirc_pct",
          title: this.$t("oven3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P67_Oven_4_Upper_ai_recirc_pct",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P72_Oven_5_Upper_ai_recirc_pct",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P51_Oven_1_Lower_ai_recirc_pct",
          title: this.$t("oven1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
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
        },
        {
          field: "Program-P61_Oven_3_Lower_ai_recirc_pct",
          title: this.$t("oven3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P66_Oven_4_Lower_ai_recirc_pct",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P71_Oven_5_Lower_ai_recirc_pct",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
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
        },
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
          visible: false,
          formatFloat: 2,
          group1: this.$t("시간"),
        },
        {
          field: "item2",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("거래선"),
        },
        {
          field: "item3",
          title: this.$t(""),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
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
          title: this.$t("%"),
          width: 140,
          alignment: "left",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("total_stretch"),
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
        {
          field: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_A",
          title: this.$t("1dip_vacuum_a"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_flt_eb_vac_prs_B",
          title: this.$t("1dip_vacuum_b"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_A",
          title: this.$t("2dip_vacuum_a"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_flt_eb_vac_prs_B",
          title: this.$t("2dip_vacuum_b"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_eba_pct",
          title: this.$t("1dip_vacuum_motor_a_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P81_Dip_Tank_1_ai_ebb_pct",
          title: this.$t("1dip_vacuum_motor_b_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_eba_pct",
          title: this.$t("2dip_vacuum_motor_a_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },
        {
          field: "Program-P82_Dip_Tank_2_ai_ebb_pct",
          title: this.$t("2dip_vacuum_motor_b_speed"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("vacuum"),
        },

        {
          field: "P00_io_spreader-I1_Data_111",
          title: this.$t("high_tension_d1"),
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
        {
          field: "Program-P12_Oven_1_Upper_ai_recirc_pct",
          title: this.$t("oven1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P22_Oven_2_Upper_ai_recirc_pct",
          title: this.$t("oven2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P32_Oven_3_Upper_ai_recirc_pct",
          title: this.$t("oven3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P42_Oven_4_Upper_ai_recirc_pct",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P52_Oven_5_Upper_ai_recirc_pct",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("upper_recirulation_fan"),
        },
        {
          field: "Program-P11_Oven_1_Lower_ai_recirc_pct",
          title: this.$t("oven1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P21_Oven_2_Lower_ai_recirc_pct",
          title: this.$t("oven2"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P31_Oven_3_Lower_ai_recirc_pct",
          title: this.$t("oven3"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P41_Oven_4_Lower_ai_recirc_pct",
          title: this.$t("oven4"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P51_Oven_5_Lower_ai_recirc_pct",
          title: this.$t("oven5"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("lower_recirulation_fan"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd01",
          title: this.$t("control1"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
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
          field: "Program-P12_Oven_1_Upper_ai_rtd04",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd05",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd06",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd07",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd08",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd12",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd13",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd09",
          title: this.$t("O"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd10",
          title: this.$t("C"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
        },
        {
          field: "Program-P12_Oven_1_Upper_ai_rtd11",
          title: this.$t("D"),
          width: 140,
          alignment: "right",
          type: "number",
          visible: false,
          formatFloat: 2,
          group1: this.$t("oven1_upper_temperature"),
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
        },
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
    async onReport(canvasURL, strTags, report_path, report_name) {
      try {
        this.print(this, canvasURL, strTags, report_path, report_name);        
      } catch (error) {
        console.log("onReport-catch exception:", error.message)
      }
    }
  },
};
</script>

