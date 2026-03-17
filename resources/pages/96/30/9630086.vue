<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col :cols="cols_left" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center pt-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('type')"
                    v-model="modelGrid1.P_TYPE_SEARCH"
                    @keypress.enter="onSearch(1)"
                    class="pr-1"
                  />
                  <v-select
                    :label="$t('use_yn')"
                    v-model="modelGrid1.P_USE_YN"
                    :items="itemUse"
                    item-value="CODE"
                    item-text="NAME"
                    persistent-hint
                    :disabled="isProcessing"
                    :loading="isProcessing"
                    dense
                    hide-details
                    class="pr-1"
                  ></v-select>
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearch(1)"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="isProcessing"
                        @click="onAddNew(1)"
                        v-on="on"
                        color="success"
                      >
                        <v-icon>mdi-plus-thick</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("add_new") }}</span>
                  </v-tooltip>

                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onConfirmDel(1)"
                        v-on="on"
                        color="error"
                        :loading="isProcessing"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete") }}</span>
                  </v-tooltip>

                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="isProcessing"
                        @click="onSave(1)"
                        v-on="on"
                        :loading="isProcessing"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col md="12">
                  <DataGridView
                    ref="grdLeft"
                    :header="[
                      {
                        dataField: 'TYPE_CODE',
                        caption: this.$t('type_code'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'TYPE_NAME',
                        caption: this.$t('type_name'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'TYPE_LNAME',
                        caption: this.$t('type_lname'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'TYPE_FNAME',
                        caption: this.$t('type_fname'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'USE_YN',
                        caption: this.$t('use_yn'),
                        allowEditing: true,
                        dataType: 'checkbox',
                      },
                      {
                        dataField: 'APPLY_FROM',
                        caption: this.$t('apply_from'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                      {
                        dataField: 'APPLY_TO',
                        caption: this.$t('apply_to'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                    ]"
                    sel_procedure="lg_sel_9630086_1"
                    select_mode="Single"
                    :auto_load="false"
                    :max_height="height_grdLeft"
                    :filter_paras="[
                      this.modelGrid1.P_TYPE_SEARCH,
                      this.modelGrid1.P_USE_YN,
                    ]"
                    upd_procedure="lg_upd_9630086_1"
                    :update_paras="[
                      'PK',
                      'TYPE_CODE',
                      'TYPE_NAME',
                      'TYPE_LNAME',
                      'TYPE_FNAME',
                      'USE_YN',
                      'APPLY_FROM',
                      'APPLY_TO',
                    ]"
                    @cellClick="cellClick_GL"
                    @is_process="isProcessing = $event"
                  />
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col :cols="cols_right" class="pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center pt-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('type')"
                    v-model="modelGrid2.P_SCH_SEARCH"
                    @keypress.enter="onSave(2)"
                    class="pr-1"
                  />
                  <v-select
                    :label="$t('use_yn')"
                    v-model="modelGrid2.P_USE_YN"
                    :items="itemUse"
                    item-value="CODE"
                    item-text="NAME"
                    persistent-hint
                    :disabled="isProcessing"
                    :loading="isProcessing"
                    dense
                    hide-details
                    class="pr-1"
                  ></v-select>
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="modelGrid1.PK == '' ? true : false"
                    @click="onSave(2)"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onAddNew(2)"
                        v-on="on"
                        color="success"
                      >
                        <v-icon>mdi-plus-thick</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("add_new") }}</span>
                  </v-tooltip>

                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onConfirmDel(2)"
                        v-on="on"
                        color="error"
                        :loading="isProcessing"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete") }}</span>
                  </v-tooltip>

                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onSave(2)"
                        v-on="on"
                        :loading="isProcessing"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col md="12">
                  <DataGridView
                    ref="grdData2"
                    :header="[
                      {
                        dataField: 'SCH_CODE',
                        caption: this.$t('sch_code'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'SCH_NAME',
                        caption: this.$t('sch_name'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'SCH_LNAME',
                        caption: this.$t('sch_lname'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'SCH_FNAME',
                        caption: this.$t('sch_fname'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'USE_YN',
                        caption: this.$t('use_yn'),
                        allowEditing: true,
                        dataType: 'checkbox',
                      },
                      {
                        dataField: 'APPLY_FROM',
                        caption: this.$t('apply_from'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                      {
                        dataField: 'APPLY_TO',
                        caption: this.$t('apply_to'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                    ]"
                    sel_procedure="lg_sel_9630086_2"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="height_grdData2"
                    :filter_paras="[
                      this.modelGrid2.P_SCH_SEARCH,
                      this.modelGrid2.P_USE_YN,
                      this.modelGrid1.PK,
                    ]"
                    upd_procedure="lg_upd_9630086_2"
                    :update_paras="[
                      'PK',
                      'TLG_PLAN_INFO_OTM_PK',
                      'SCH_CODE',
                      'SCH_NAME',
                      'SCH_LNAME',
                      'SCH_FNAME',
                      'USE_YN',
                      'APPLY_FROM',
                      'APPLY_TO',
                    ]"
                    :default_value="{
                      TLG_PLAN_INFO_OTM_PK: this.modelGrid1.PK,
                    }"
                    @is_process="isProcessing = $event"
                  />
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center pt-2">
                  <v-text-field
                    clearable
                    dense
                    hide-details
                    :label="$t('type')"
                    v-model="modelGrid3.P_PROPERTY_SEARCH"
                    @keypress.enter="onSearch(3)"
                    class="pr-1"
                  />
                  <v-select
                    :label="$t('use_yn')"
                    v-model="modelGrid3.P_USE_YN"
                    :items="itemUse"
                    item-value="CODE"
                    item-text="NAME"
                    persistent-hint
                    :disabled="isProcessing"
                    :loading="isProcessing"
                    dense
                    hide-details
                    class="pr-1"
                  ></v-select>
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="modelGrid1.PK == '' ? true : false"
                    @click="onSearch(3)"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onAddNew(3)"
                        v-on="on"
                        color="success"
                      >
                        <v-icon>mdi-plus-thick</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("add_new") }}</span>
                  </v-tooltip>

                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onConfirmDel(3)"
                        v-on="on"
                        color="error"
                        :loading="isProcessing"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("delete") }}</span>
                  </v-tooltip>

                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :color="currentTheme"
                        :disabled="modelGrid1.PK == '' ? true : false"
                        @click="onSave(3)"
                        v-on="on"
                        :loading="isProcessing"
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col md="12">
                  <DataGridView
                    ref="grdData3"
                    :header="[
                      {
                        dataField: 'ASSET_CODE',
                        caption: this.$t('asset_code'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'ASSET_NAME',
                        caption: this.$t('asset_name'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'USE_YN',
                        caption: this.$t('use_yn'),
                        allowEditing: true,
                        dataType: 'checkbox',
                      },
                      {
                        dataField: 'APPLY_FROM',
                        caption: this.$t('apply_from'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                      {
                        dataField: 'APPLY_TO',
                        caption: this.$t('apply_to'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                    ]"
                    sel_procedure="lg_sel_9630086_3"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="height_grdData3"
                    :filter_paras="[
                      this.modelGrid3.P_PROPERTY_SEARCH,
                      this.modelGrid3.P_USE_YN,
                      this.modelGrid1.PK,
                    ]"
                    upd_procedure="lg_upd_9630086_3"
                    :update_paras="[
                      'PK',
                      'TLG_PLAN_INFO_OTM_PK',
                      'TLG_MA_ASSET_PK',
                      'ASSET_CODE',
                      'ASSET_NAME',
                      'USE_YN',
                      'APPLY_FROM',
                      'APPLY_TO',
                    ]"
                    :default_value="{
                      TLG_PLAN_INFO_OTM_PK: this.modelGrid1.PK,
                    }"
                    @is_process="isProcessing = $event"
                  />
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <confirm-dialog
      ref="confirm_dialog"
      @onConfirm="onDel_Data(1)"
    ></confirm-dialog>
    <confirm-dialog
      ref="confirm_del_g2"
      @onConfirm="onDel_Data(2)"
    ></confirm-dialog>
    <confirm-dialog
      ref="confirm_del_g3"
      @onConfirm="onDel_Data(3)"
    ></confirm-dialog>

    <alert-dialog ref="alertDialog" />
    <v-dialog v-model="open_pro_yn" max-width="1500">
      <v-card outlined tile v-resize="onResize">
        <v-card-title class="headline primary-gradient white--text py-2"
          >{{ $t("property_list") }}
          <v-spacer></v-spacer>
          <v-icon dark @click="open_pro_yn = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-container fluid class="pt-0">
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col md="12" class="d-flex align-center">
              <v-select
                :label="$t('item_group')"
                v-model="modelgrdData4.P_TCO_ITEMGRP_PK"
                :items="itemGRPITEM"
                item-value="PK"
                item-text="GRP_NM"
                persistent-hint
                :disabled="isProcessing"
                :loading="isProcessing"
                dense
                hide-details
                class="pr-1"
              ></v-select>
              <v-text-field
                clearable
                dense
                hide-details
                persistent-hint
                :label="$t('property_code')"
                v-model="modelgrdData4.P_S_NO"
                class="pl-1 pr-1"
                @keypress.enter="onSearch(4)"
              />
              <v-text-field
                clearable
                dense
                hide-details
                persistent-hint
                :label="$t('property_name')"
                v-model="modelgrdData4.P_S_NM"
                class="pl-1 pr-1"
                @keypress.enter="onSearch(4)"
              />

              <v-btn
                icon
                tile
                :color="currentTheme"
                :disabled="isProcessing"
                @click="onSearch(4)"
                :loading="isProcessing"
              >
                <v-icon>mdi-magnify</v-icon>
              </v-btn>

              <v-tooltip>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    icon
                    tile
                    color="success"
                    :disabled="isProcessing"
                    @click="onSelect"
                    :title="$t('select')"
                    v-bind="attrs"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-cursor-pointer</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("select") }}</span>
              </v-tooltip>
            </v-col>
          </v-row>

          <v-row no-gutters align="center" justify="space-between">
            <v-col cols="12">
              <!-- Table -->
              <v-card outlined tile v-resize="onResize">
                <DataGridView
                  ref="grdData4"
                  :header="[
                    {
                      dataField: 'CODE',
                      caption: this.$t('code'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'NAME',
                      caption: this.$t('asset_name'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'ASSET_NAME_SHORT',
                      caption: this.$t('short_name'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'PROD_DATE',
                      caption: this.$t('prod_date'),
                      allowEditing: false,
                      dataType: 'date',
                    },
                  ]"
                  sel_procedure="LG_SEL_9630086_PROPERTY"
                  select_mode="Multiple"
                  :auto_load="false"
                  :filter_paras="[
                    this.modelgrdData4.P_COMPANY_PK,
                    this.modelgrdData4.P_S_NO,
                    this.modelgrdData4.P_S_NM,
                    this.modelgrdData4.P_TCO_ITEMGRP_PK,
                    this.modelgrdData4.P_PARENT_GROUP_TYPE,
                  ]"
                  @onSelectionChanged="onSel_grdData4"
                  @is_process="isProcessing = $event"
                />
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import DxTabs, { DxItem } from "devextreme-vue/tabs";
import DxDataGrid, {
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxSummary,
  DxTotalItem,
  DxColumn,
  DxSelection,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxGroupItem,
  DxGrouping,
  DxGroupPanel,
  DxValueFormat,
  DxScrolling,
  DxExport,
  DxFormat,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import DataGridView from "@/components/control/DataGridView";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import { ValueType } from "exceljs";
import DxSelectBox from "devextreme-vue/select-box";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    DxDataGrid,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling,
    DxExport,
    exportDataGrid,
    DxFormat,
    DataGridView,
    "billto-dialog": PartnerDialog,
    employeedialog: EmployeeDialog,
    confirmDialog,
    "free-item-dialog": FreeItemDialog,
    "alert-dialog": AlertDialog,
    DxTabs,
    DxSelectBox,
    DxItem,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
  },

  data: () => ({
    itemUse: [
      {
        CODE: "Y",
        NAME: "Y",
      },
      {
        CODE: "N",
        NAME: "N",
      },
      {
        CODE: "",
        NAME: "ALL",
      },
    ],
    modelGrid1: {
      P_TYPE_SEARCH: "",
      P_USE_YN: "",
      PK: "",
    },
    modelGrid2: {
      P_SCH_SEARCH: "",
      P_USE_YN: "",
    },
    modelGrid3: {
      P_PROPERTY_SEARCH: "",
      P_USE_YN: "",
    },
    modelgrdData4: {
      P_COMPANY_PK: "",
      P_S_NO: "",
      P_S_NM: "",
      P_TCO_ITEMGRP_PK: "",
      P_PARENT_GROUP_TYPE: "",
    },

    cols_right: 7,
    cols_left: 5,
    open_pro_yn: false,
    row_sel_grdData4: [],
    itemGRPITEM: [],
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    searchTypeList() {
      return [
        { text: this.$t("obj_id"), value: "OBJ_ID" },
        { text: this.$t("obj_name"), value: "OBJ_NAME" },
      ];
    },

    height_grdLeft() {
      return this.windowHeight - 170;
    },
    height_grdData2() {
      return this.windowHeight * 0.5 - 170;
    },
    height_grdData3() {
      return this.windowHeight - (this.windowHeight * 0.5 - 170) - 250;
    },
  },
  mounted() {
    this.InnitList();
  },

  created() {},
  watch: {
    open_pro_yn(value) {
      if (!value) {
        this.$refs.grdData4.Clear();
      }
    },
  },

  methods: {
    onSelect() {
      this.open_pro_yn = false;
      if (this.row_sel_grdData4) {
        this.row_sel_grdData4.forEach((item) => {
          this.$refs.grdData3.addRowStruct({
            TLG_MA_ASSET_PK: item.PK,
            ASSET_CODE: item.CODE,
            ASSET_NAME: item.NAME,
            USE_YN: "Y",
          });
        });
      }
      this.$refs.grdData4.Clear();
      this.row_sel_grdData4 = [];
    },
    onSel_grdData4(e) {
      this.row_sel_grdData4 = e.selectedRowsData;
    },
    cellClick_GL(e) {
      this.modelGrid1.PK = e.data.PK;
      setTimeout(() => {
        this.$refs.grdData2.loadData();
      }, 500);
      setTimeout(() => {
        this.$refs.grdData3.loadData();
      }, 500);
    },
    onAddNew(pos) {
      switch (pos) {
        case 1:
          this.$refs.grdLeft.addRow();
          break;
        case 2:
          this.$refs.grdData2.addRow();
          break;
        case 3:
          this.open_pro_yn = true;
          break;
      }
    },

    onSave(pos) {
      switch (pos) {
        case 1:
          this.$refs.grdLeft.saveData();
          break;
        case 2:
          this.$refs.grdData2.saveData();
          break;
        case 3:
          this.$refs.grdData3.saveData();
          break;
      }
    },

    onDel_Data(pos) {
      switch (pos) {
        case 1:
          setTimeout(() => {
            this.$refs.grdLeft.deleteRows();
          }, 500);
          setTimeout(() => {
            this.onSave(pos);
          }, 500);
          break;
        case 2:
          setTimeout(() => {
            this.$refs.grdData2.deleteRows();
          }, 500);
          setTimeout(() => {
            this.onSave(pos);
          }, 500);
          break;
        case 3:
          setTimeout(() => {
            this.$refs.grdData3.deleteRows();
          }, 500);
          setTimeout(() => {
            this.onSave(pos);
          }, 500);
          break;
      }
    },

    onConfirmDel(pos) {
      switch (pos) {
        case 1:
          this.$refs.confirm_dialog.showConfirm(
            this.$t("do_you_want_to_delete_data"),
              "warning"
          );
          break;
        case 2:
          this.$refs.confirm_del_g2.showConfirm(
            this.$t("do_you_want_to_delete_data"),
              "warning"
          );
          break;
        case 3:
          this.$refs.confirm_del_g3.showConfirm(
            this.$t("do_you_want_to_delete_data"),
              "warning"
          );
          break;
      }
    },

    onSearch(pos) {
      switch (pos) {
        case 1:
          this.$refs.grdLeft.loadData();
          break;
        case 2:
          this.$refs.grdData2.loadData();
          break;
        case 3:
          this.$refs.grdData3.loadData();
          break;
        case 4:
          this.$refs.grdData4.loadData();
          break;
      }
    },

    async InnitList() {
      const promises = [
        (this.itemGRPITEM = await this.getDataList(
          "LG_SEL_9630086_ITEM_GROUP"
        )),
      ];

      await Promise.all(promises);
      this.itemGRPITEM.unshift({
        PK: "",
        GRP_NM: "ALL",
      });
    },
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    async onProcessTab(p_procedure_name, param) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param,
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result[0] != 0) {
        if (result) {
          this.showNotification(
            "success",
            this.$t("success"),
            "",
            10000
          );
        }
        return;
      }
    },

    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure,
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },
  },
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input {
  color: red;
}
.cssTabs {
  height: 25px;
  width: 100%;
  text-align: "center";
  display: "inline-block";
  font-weight: bold;
  border: 1px;
}
#resizable {
  width: 150px;
  height: 150px;
  padding: 0.5em;
}
#resizable h3 {
  text-align: center;
  margin: 0;
}
</style>
