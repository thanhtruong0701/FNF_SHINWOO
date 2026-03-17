<template>
  <v-container fluid class="px-0 pt-0">
    <v-row align="center" justify="space-between" no-gutters>
      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-select
          :label="$t('item_group')"
          v-model="lstItemGroup"
          :items="itemItemGroup"
          item-text="GRP_NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>
      <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
        <!-- <v-text-field clearable dense hide-details outlined :label="$t('asset id', _dictformid)" v-model="txtAssetID"                      
        ></v-text-field>-->
        <v-autocomplete
          v-model="txtAssetID"
          :items="itemAssetID"
          item-text="ASSET_CODE"
          item-value="PK"
          dense
          filled
          clearable
          :label="$t('asset id')"
          :disabled="isProcessing"
        ></v-autocomplete>
      </v-col>
      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-select
          :label="$t('maintenance')"
          v-model="lstMaintenance"
          :items="itemMaintenance"
          item-text="CODE_NM"
          item-value="CODE"
          persistent-hint
        ></v-select>
      </v-col>

      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-menu
          ref="lastFrom"
          v-model="lastFrom"
          :close-on-content-click="false"
          :return-value.sync="txtLastFrom"
          transition="scale-transition"
          offset-y
          min-width="290px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-text-field
              v-model="txtLastFrom"
              :label="$t('last_maintenance_to_date', _dictformid)"
              readonly
              v-bind="attrs"
              v-on="on"
              :disabled="isProcessing"
            ></v-text-field>
          </template>
          <v-date-picker v-model="txtLastFrom" type="date" no-title scrollable>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="lastFrom = false">Cancel</v-btn>
            <v-btn
              text
              color="primary"
              @click="$refs.lastFrom.save(txtLastFrom)"
              >OK</v-btn
            >
          </v-date-picker>
        </v-menu>
      </v-col>

      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-menu
          ref="lastTo"
          v-model="lastTo"
          :close-on-content-click="false"
          :return-value.sync="txtLastTo"
          transition="scale-transition"
          offset-y
          min-width="290px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-text-field
              v-model="txtLastTo"
              :label="$t('last_maintenance_from_date', _dictformid)"
              readonly
              v-bind="attrs"
              v-on="on"
              :disabled="isProcessing"
            ></v-text-field>
          </template>
          <v-date-picker v-model="txtLastTo" type="date" no-title scrollable>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="lastTo = false">Cancel</v-btn>
            <v-btn text color="primary" @click="$refs.lastTo.save(txtLastTo)"
              >OK</v-btn
            >
          </v-date-picker>
        </v-menu>
      </v-col>

      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-menu
          ref="nextFrom"
          v-model="nextFrom"
          :close-on-content-click="false"
          :return-value.sync="txtNextFrom"
          transition="scale-transition"
          offset-y
          min-width="290px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-text-field
              v-model="txtNextFrom"
              :label="$t('next_maintenance_to_date', _dictformid)"
              readonly
              v-bind="attrs"
              v-on="on"
              :disabled="isProcessing"
            ></v-text-field>
          </template>
          <v-date-picker v-model="txtNextFrom" type="date" no-title scrollable>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="nextFrom = false">Cancel</v-btn>
            <v-btn
              text
              color="primary"
              @click="$refs.nextFrom.save(txtNextFrom)"
              >OK</v-btn
            >
          </v-date-picker>
        </v-menu>
      </v-col>

      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-menu
          ref="nextTo"
          v-model="nextTo"
          :close-on-content-click="false"
          :return-value.sync="txtNextTo"
          transition="scale-transition"
          offset-y
          min-width="290px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-text-field
              v-model="txtNextTo"
              :label="$t('next_maintenance_from_date', _dictformid)"
              readonly
              v-bind="attrs"
              v-on="on"
              :disabled="isProcessing"
            ></v-text-field>
          </template>
          <v-date-picker v-model="txtNextTo" type="date" no-title scrollable>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="nextTo = false">Cancel</v-btn>
            <v-btn text color="primary" @click="$refs.nextTo.save(txtNextTo)"
              >OK</v-btn
            >
          </v-date-picker>
        </v-menu>
      </v-col>

      <v-col md="2" sm="2" lg="1" cols="12" class="pt-2 pr-2">
        <v-select
          :label="$t('institution', _dictformid)"
          v-model="lstInstitution"
          :items="itemInstitution"
          item-text="CODE_NM"
          item-value="CODE"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>

      <v-col md="1" sm="1" lg="1" cols="12" class="pt-2 pr-2">
        <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster">
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </v-col>
    </v-row>

    <v-row align="center" justify="center">
      <v-col cols="12" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DxDataGrid
            column-resizing-mode="widget"
            :allow-column-resizing="true"
            :data-source="dataList"
            :height="heightGrid"
            :row-alternation-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :no-data-text="$t('no_data', 'common')"
            ref="grdMaster"
            :column-auto-width="true"
            dateSerializationFormat="yyyyMMdd"
            @rowPrepared="onrowPrepared2"
          >
            <DxColumn
              data-field="NO"
              :allow-editing="false"
              :caption="$t('no')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="ASSET_NAME_SHORT"
              :allow-editing="false"
              :caption="$t('short_name')"
              :allow-filtering="false"
            >
            </DxColumn>
            <DxColumn
              data-field="ASSET_CODE"
              :allow-editing="false"
              :caption="$t('asset_id')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="ASSET_NAME"
              :allow-editing="false"
              :caption="$t('asset_name')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="BRAND"
              :allow-editing="false"
              :caption="$t('brand')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="ASSET_SERIAL_NUMBER"
              :allow-editing="false"
              :caption="$t('s_n')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="ASSET_MODEL"
              :allow-editing="false"
              :caption="$t('model')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="DEGREE"
              :allow-editing="false"
              :caption="$t('degree')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="START_ORGANIZATION"
              :allow-editing="false"
              :caption="$t('start_organization')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="CHARGER"
              :allow-editing="false"
              :caption="$t('charger')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="BUY_DATE"
              :allow-editing="false"
              :caption="$t('buy_date')"
              :allow-filtering="false"
              data-type="date"
              :format="curLang.DATE_FORMAT"
            ></DxColumn>
            <DxColumn
              data-field="ASSET_AMT"
              :allow-editing="false"
              :caption="$t('asset_amt')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="MA_TYPE"
              :allow-editing="false"
              :caption="$t('m_type')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="MA_VALUE"
              :allow-editing="false"
              :caption="$t('m_value')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="MAINTENANCE_DATE"
              :allow-editing="true"
              :caption="$t('last_date')"
              :allow-filtering="true"
              data-type="date"
              :format="curLang.DATE_FORMAT"
            ></DxColumn>
            <DxColumn
              data-field="NEXT_MAINTENANCE_DATE"
              :allow-editing="true"
              :caption="$t('next_maintenance_date')"
              :allow-filtering="true"
              data-type="date"
              :format="curLang.DATE_FORMAT"
            ></DxColumn>
            <DxColumn
              data-field="NEXT_MAINTENANCE_DATE"
              :allow-editing="true"
              :caption="$t('remained_date')"
              :allow-filtering="true"
              data-type="date"
              :format="curLang.DATE_FORMAT"
            ></DxColumn>
            <DxColumn
              data-field="MAINTENANCE_DATE"
              :allow-editing="true"
              :caption="$t('maintenance_date')"
              :allow-filtering="true"
              data-type="date"
              :format="curLang.DATE_FORMAT"
            ></DxColumn>
            <DxColumn
              data-field="AMT"
              :allow-editing="true"
              :caption="$t('amt')"
              :allow-filtering="false"
              data-type="number"
            ></DxColumn>
            <DxColumn
              data-field="INSTITUTION"
              :allow-editing="false"
              :caption="$t('institution')"
              :allow-filtering="false"
            >
              <DxLookup
                display-expr="CODE_NM"
                value-expr="CODE"
                :data-source="itemInstitution_grid"
              />
            </DxColumn>
            <DxColumn
              data-field="RETIRED_DATE"
              :allow-editing="true"
              :caption="$t('retired_date')"
              :allow-filtering="true"
              data-type="date"
              :format="curLang.DATE_FORMAT"
            ></DxColumn>
            <DxColumn
              data-field="USE_DATE"
              :allow-editing="true"
              :caption="$t('use_date')"
              :allow-filtering="true"
            ></DxColumn>
            <DxColumn
              data-field="RETIRED_REASON"
              :allow-editing="true"
              :caption="$t('retired_reason')"
              :allow-filtering="true"
            ></DxColumn>
            <DxColumn
              data-field="CURRENT_ORGANIZATION"
              :allow-editing="false"
              :caption="$t('current_organization')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="CURRENT_CHARGER"
              :allow-editing="false"
              :caption="$t('current_charger')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="MANAGE_NO"
              :allow-editing="false"
              :caption="$t('manage_no')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="RESULT"
              :allow-editing="false"
              :caption="$t('result')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="LABEL_YN"
              :allow-editing="true"
              :caption="$t('label_attach_y_n')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="INSPECTION_CHARGER"
              :allow-editing="true"
              :caption="$t('inspection_charger')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="ASSET_DES"
              :allow-editing="false"
              :caption="$t('description')"
              :allow-filtering="false"
            ></DxColumn>
            <DxColumn
              data-field="REMARK"
              :allow-editing="false"
              :caption="$t('remark')"
              :allow-filtering="false"
            ></DxColumn>
            <DxEditing
              mode="cell"
              start-edit-action="dblClick"
              :allow-updating="false"
            />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
          </DxDataGrid>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { DxDateBox, DxCalendarOptions } from "devextreme-vue/date-box";
import DxDataGrid, { DxExport } from "devextreme-vue/data-grid";

export default {
  layout: "default",
  middleware: "user",

  components: {
    DxDateBox,
    DxCalendarOptions,
    DxDataGrid,
    DxExport
  },

  data: () => ({
    itemItemGroup: [],
    itemAssetID: [],
    itemMaintenance: [],
    itemInstitution: [],
    dataList: [],
    itemInstitution_grid: [],
    lstItemGroup: "",
    txtAssetID: "",
    lstMaintenance: "",
    lastFrom: false,
    txtLastFrom: new Date()
      .toISOString()
      .replace("T", " ")
      .substr(0, 11),
    lastTo: false,
    txtLastTo: new Date()
      .toISOString()
      .replace("T", " ")
      .substr(0, 11),
    nextFrom: false,
    txtNextFrom: new Date()
      .toISOString()
      .replace("T", " ")
      .substr(0, 11),
    nextTo: false,
    txtNextTo: new Date()
      .toISOString()
      .replace("T", " ")
      .substr(0, 11),
    lstInstitution: ""
  }),

  watch: {
    lstItemGroup(value) {
      this.getAssetList([value]);
    }
  },

  computed: {
    heightGrid() {
      
      if( this.windowHeigh >= 969)
      {
        return this.windowHeight - 200;
      }
      else{
        return this.windowHeight - 200;
      }
      
    },
    user() {
      return this.$store.getters["auth/user"];
    }
  },

  mounted() {
    this.getItemGroup();
    this.getMaintenance();
    this.getInstitution();
    this.getAssetList([""]);
  },

  methods: {
    async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ITEMGRP"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemItemGroup = result;
      } else {
        this.itemItemGroup = [];
      }
    },

    async getMaintenance() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_MAINTENANCE"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemMaintenance = result;
      } else {
        this.itemMaintenance = [];
      }
    },

    async getInstitution() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_INSTITUTION"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemInstitution = result;
        this.itemInstitution_set = result;
        this.itemInstitution_grid = result;
      } else {
        this.itemInstitution = [];
        this.itemInstitution_set = [];
        this.itemInstitution_grid = [];
      }
    },

    async getAssetList(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ASSET",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemAssetID = result;
      } else {
        this.itemAssetID = [];
      }
    },

    onSearchGridMaster() {
      let params = [
        this.lstItemGroup,
        this.txtAssetID,
        this.lstMaintenance,
        this.txtLastFrom.replace("-", "").replace("-", ""),
        this.txtLastTo.replace("-", "").replace("-", ""),
        this.txtNextFrom.replace("-", "").replace("-", ""),
        this.txtNextTo.replace("-", "").replace("-", ""),
        this.lstInstitution
      ];
      this.getDataMaster(params);
    },

    async getDataMaster(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9610030_GRID",
        para: paramsData
      };
      this.dataList = await this._dsoCall(dso, "select", false);
    },
    onrowPrepared2(e) {
      e.component.refresh(true);
    }
  }
};
</script>
