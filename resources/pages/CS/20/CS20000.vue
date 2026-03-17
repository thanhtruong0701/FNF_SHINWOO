<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" class="pa-1">
        <v-row no-gutters>
          <v-col md="12">
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row align="center" justify="space-between">
                      <v-col md="2" class="pt-3">
                        <BaseSelect
                          :label="$t('service_type')"
                          v-model="modelSearch.P_SERVICE_TYPE"
                          :lstData="lstServiceType"
                          item-text="NAME"
                          item-value="CODE"
                          :text_all="$t('all')"
                        />
                      </v-col>
                      <v-col md="2" class="pt-3">
                        <BaseInput
                          :label="$t('service_code')"
                          v-model="modelSearch.P_SERVICE_CODE"
                          @keyPressEnter="onClickButton('btnSearch')" 
                        />
                      </v-col>
                      <v-col md="2" class="pt-3">
                        <BaseInput
                          :label="$t('service_name')"
                          v-model="modelSearch.P_SERVICE_NAME"
                          @keyPressEnter="onClickButton('btnSearch')" 
                        />
                      </v-col>
                      <v-col md="2" class="pt-3">
                        <BaseInput
                          :label="$t('service_kname')"
                          v-model="modelSearch.P_SERVICE_KNAME"
                          @keyPressEnter="onClickButton('btnSearch')" 
                        />
                      </v-col>
                      <v-col md="2" class="pt-3">
                        <BaseInput
                          :label="$t('service_lname')"
                          v-model="modelSearch.P_SERVICE_LNAME"
                          @keyPressEnter="onClickButton('btnSearch')" 
                        />
                      </v-col>
                      <v-col md="2" class="pt-3">
                        <BaseSelect
                          :label="$t('use_yn')"
                          v-model="modelSearch.P_USE_YN"
                          :lstData="lstUseYN"
                          item-text="NAME"
                          item-value="CODE"
                        />
                      </v-col>
                    </v-row>
                    <v-row align="center" justify="space-between">
                      <v-col md="2" class="pt-3">
                        <BaseSelect
                          :label="$t('category')"
                          v-model="modelSearch.P_CATEGORY"
                          :lstData="lstServiceCategory"
                          item-text="NAME"
                          item-value="CODE"
                          :text_all="$t('all')"
                        />
                      </v-col>
                      <v-col md="2" class="pt-0">
                        <BaseDatePicker
                          :label="$t('apply_from_date_from')"
                          v-model="modelSearch.P_FROM_DT_FROM"
                        />
                      </v-col>
                      <v-col md="2" class="pt-0">
                        <BaseDatePicker
                          :label="$t('apply_from_date_to')"
                          v-model="modelSearch.P_FROM_DT_TO"
                        />
                      </v-col>
                      <v-col md="2" class="pt-0">
                        <BaseDatePicker
                          :label="$t('apply_to_date_from')"
                          v-model="modelSearch.P_TO_DT_FROM"
                        />
                      </v-col>
                      <v-col md="2" class="pt-0">
                        <BaseDatePicker
                          :label="$t('apply_to_date_to')"
                          v-model="modelSearch.P_TO_DT_TO"
                        />
                      </v-col>
                      <v-col md="4" class="pt-0"> </v-col>
                    </v-row>
                  </v-card>
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row align="center" justify="space-between">
                      <v-col md="6" class="pt-3"> </v-col>
                      <v-col md="2" class="pt-3" align="center">
                        <i style="color: red"
                          >{{ $t("rows") }} : {{ this.rows }}
                        </i>
                      </v-col>
                      <v-col md="4" class="pt-3">
                        <v-row justify="end" class="mr-1">
                          <BaseButton
                            icon_type="search"
                            :btn_text="$t('search')"
                            :disabled="isProcessing"
                            @onclick="onClickButton('btnSearch')"
                          />
                          <BaseButton
                            icon_type="add_new"
                            :btn_text="$t('btn_add')"
                            :disabled="isProcessing"
                            @onclick="onClickButton('btnAddNew')"
                          />
                          <BaseButton
                            icon_type="save"
                            :btn_text="$t('save')"
                            :disabled="isProcessing"
                            @onclick="onClickButton('btnSave')"
                          />
                          <BaseButton
                            icon_type="delete"
                            :btn_text="$t('delete')"
                            :disabled="isProcessing"
                            @onclick="onClickButton('btnDelete')"
                          />
                        </v-row>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"
                    sel_procedure="CW_SEL_CS20000_1_NOCACHE"
                    upd_procedure="CW_UPD_CS20000_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @cellDblClick="onCellDbClick"
                    @setDataSource="onAfterLoad"
                    :filter_paras="[
                      this.modelSearch.P_SERVICE_TYPE,
                      this.modelSearch.P_SERVICE_CODE,
                      this.modelSearch.P_SERVICE_NAME,
                      this.modelSearch.P_SERVICE_KNAME,
                      this.modelSearch.P_SERVICE_FNAME,
                      this.modelSearch.P_FROM_DT_FROM,
                      this.modelSearch.P_FROM_DT_TO,
                      this.modelSearch.P_TO_DT_FROM,
                      this.modelSearch.P_TO_DT_TO,
                      this.modelSearch.P_USE_YN,
                      this.modelSearch.P_CATEGORY,
                    ]"
                    :update_paras="[
                      'PK',
                      'SERVICE_TYPE',
                      'SERVICE_CODE',
                      'SERVICE_NAME',
                      'SERVICE_KNAME',
                      'SERVICE_LNAME',
                      'STANDARD_PRICE',
                      'OT_RATE',
                      'UOM',
                      'UOM_VN',
                      'USE_YN',
                      'VALID_FROM',
                      'VALID_TO',
                      'AUTO_CAL_YN',
                      'CALCULATED',
                      'VN_SCOPE_OF_WORK',
                      'SCOPE_OF_WORK',
                      'DESCRIPTION',
                      'SERVICE_CATEGORY',
                    ]"
                    :header="[
                      {
                        dataField: 'SERVICE_CATEGORY',
                        caption: this.$t('category'),
                        allowEditing: true,
                        lookup: {
                          dataSource: this.lstServiceCategory,
                          displayExpr: 'NAME',
                          valueExpr: 'CODE',
                        },
                      },
                      {
                        dataField: 'SERVICE_TYPE',
                        caption: this.$t('service_type'),
                        allowEditing: true,
                        lookup: {
                          dataSource: this.lstServiceType,
                          displayExpr: 'NAME',
                          valueExpr: 'CODE',
                        },
                      },
                      {
                        dataField: 'SERVICE_CODE',
                        caption: this.$t('service_code'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'SERVICE_NAME',
                        caption: this.$t('service_name'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'SERVICE_KNAME',
                        caption: this.$t('service_kname'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'SERVICE_LNAME',
                        caption: this.$t('service_lname'),
                        allowEditing: true,
                      },
                      {
                        dataField: 'STANDARD_PRICE',
                        caption: this.$t('standard_price'),
                        allowEditing: true,
                        formatFloat: '2',
                      },
                      {
                        dataField: 'OT_RATE',
                        caption: this.$t('ot_rate'),
                        allowEditing: true,
                        formatFloat: '1',
                      },
                      {
                        dataField: 'UOM',
                        caption: this.$t('uom'),
                        allowEditing: true,
                        lookup: {
                          dataSource: this.lstUOM,
                          displayExpr: 'NAME',
                          valueExpr: 'CODE',
                        },
                      },
                      {
                        dataField: 'UOM_VN',
                        caption: this.$t('uom_vn'),
                        allowEditing: true,
                        lookup: {
                          dataSource: this.lstUOM_VN,
                          displayExpr: 'NAME',
                          valueExpr: 'CODE',
                        },
                      },
                      {
                        dataField: 'USE_YN',
                        caption: this.$t('use_yn'),
                        allowEditing: true,
                        dataType: 'checkbox',
                      },
                      {
                        dataField: 'VALID_FROM',
                        caption: this.$t('apply_from_date'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                      {
                        dataField: 'VALID_TO',
                        caption: this.$t('apply_to_date'),
                        allowEditing: true,
                        dataType: 'date',
                      },
                      {
                        dataField: 'AUTO_CAL_YN',
                        caption: this.$t('auto_cal_yn'),
                        allowEditing: true,
                        dataType: 'checkbox',
                      },
                      {
                        dataField: 'CALCULATED',
                        caption: this.$t('calculated'),
                        allowEditing: true,
                        width: 250,
                      },
                      {
                        dataField: 'VN_SCOPE_OF_WORK',
                        caption: this.$t('vn_scope_of_work'),
                        allowEditing: false,
                        width: 250,
                      },
                      {
                        dataField: 'SCOPE_OF_WORK',
                        caption: this.$t('scope_of_work'),
                        allowEditing: false,
                        width: 250,
                      },
                      {
                        dataField: 'DESCRIPTION',
                        caption: this.$t('remark'),
                        allowEditing: true,
                      },
                    ]"
                  />
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <confirm-dialog
      ref="confirmDialog"
      @onConfirm="onClickButton('btnAgreeCF')"
    ></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <upd-infor ref="refUpdInfor"></upd-infor>
    <upd-infor-cal ref="refUpdInforCal"></upd-infor-cal>
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import UpdInfor from "@/pages/CS/20/CS20000_POP01";
import UpdInforCal from "@/pages/CS/20/CS20000_POP02";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    UpdInfor,
    UpdInforCal,
  },
  data: () => ({
    lstUOM: [],
    lstUOM_VN: [],
    lstServiceType: [],
    lstServiceCategory: [],
    lstUseYN: [],
    rows: 0,
    CustomerType: "",
    chkCheckAll1: false,

    modelSearch: {
      P_SERVICE_TYPE: "",
      P_SERVICE_CODE: "",
      P_SERVICE_NAME: "",
      P_SERVICE_KNAME: "",
      P_SERVICE_FNAME: "",
      P_FROM_DT_FROM: "",
      P_FROM_DT_TO: "",
      P_TO_DT_FROM: "",
      P_TO_DT_TO: "",
      P_USE_YN: "",
      P_CATEGORY: "",
    },

    objClick: "",

    cellDblClickGrdDetail: {},
  }),
  created() {
    /*TODO: */
    this.SYS_SEL_LIST_UOM([""]);
     this.SYS_SEL_LIST_UOM_VN([""]);
    this.getListCodes();
    this.lstUseYN = [
      { CODE: "", NAME: "ALL" },
      { CODE: "Y", NAME: "Y" },
      { CODE: "N", NAME: "N" },
    ];
  },

  watch: {},
  mounted() {
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    },
  },
  methods: {
    onAfterLoad() {
      this.rows = this.$refs.grdDetail01.getDataSource().length;
    },

    onCellDbClick(_event) {
      if (this._hasValue(_event.data.PK)) {
        this.objClick = "";
        switch (_event.column.dataField) {
          case "VN_SCOPE_OF_WORK":
            this.objClick = "VN_SCOPE_OF_WORK";
            if (this.objClick != "") {
              this.$refs.refUpdInfor.P_TCS_ITEM_PK = _event.data.PK;
              this.$refs.refUpdInfor.P_COL_NAME = this.objClick;
              this.$refs.refUpdInfor.dialogIsShow = true;
            }
            break;
          case "SCOPE_OF_WORK":
            this.objClick = "SCOPE_OF_WORK";
            if (this.objClick != "") {
              this.$refs.refUpdInfor.P_TCS_ITEM_PK = _event.data.PK;
              this.$refs.refUpdInfor.P_COL_NAME = this.objClick;
              this.$refs.refUpdInfor.dialogIsShow = true;
            }
            break;
          case "CALCULATED":
            this.objClick = "CALCULATED";
            if (this.objClick != "") {
              this.$refs.refUpdInforCal.P_TCS_ITEM_PK = _event.data.PK;
              this.$refs.refUpdInforCal.P_COL_NAME = this.objClick;
              this.$refs.refUpdInforCal.dialogIsShow = true;
            }
            break;
        }
      }
    },

    onAddNew() {
      let insertRow = {};
      insertRow.PK = "";
      insertRow.SERVICE_CODE = "";
      insertRow.SERVICE_NAME = "";
      insertRow.SERVICE_KNAME = "";
      insertRow.SERVICE_LNAME = "";
      insertRow.SERVICE_TYPE = this.lstServiceType[0].CODE;
      insertRow.STANDARD_PRICE = 0;
      insertRow.OT_RATE = 0;
      insertRow.UOM = this.lstUOM[0].CODE;
      insertRow.UOM_VN = this.lstUOM[0].CODE;
      insertRow.AUTO_CAL_YN = "Y";
      insertRow.CALCULATED = "";
      insertRow.USE_YN = "Y";
      insertRow.VN_SCOPE_OF_WORK = "";
      insertRow.SCOPE_OF_WORK = "";
      insertRow.VALID_FROM = "";
      insertRow.VALID_TO = "";
      insertRow.SERVICE_CATEGORY = this.lstServiceCategory[0].CODE;
      this.$refs.grdDetail01.addRowStruct(insertRow);
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();
          break;
        case "btnAddNew":
          //  if (!this._hasValue(this.modelSearch.P_TCO_BUSPARTNER_PK) || !this._hasValue(this.modelSearch.P_TAC_ABPL_PK))
          //  {
          //    this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
          //    return;
          //  }
          this.onAddNew();
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnGetSOPrice":
          this.objClick = "btnGetSOPrice";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_get_price_from_sale_order")
          );
          break;

        case "btnAgreeCF":
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();
          }

          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([this.modelSearch.P_TCO_COMPANY_PK]);
          break;
      }
    },

    callBackFreeItem(objData) {
      if (objData) {
      }
    },

    /*NOTE: */

    onEndEditGrid(e) {},

    /*NOTE: */
    async SYS_SEL_LIST_UOM(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_UOM",
        para: _param,
      };
      this.lstUOM = await this._dsoCall(dso, "select", false);
    },
    async SYS_SEL_LIST_UOM_VN(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_UOM_VN",
        para: _param,
      };
      this.lstUOM_VN = await this._dsoCall(dso, "select", false);
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];
      }
      this.$refs.grdDetail01.reRender();
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["CS0018", "CS0025"],
        this.user.TCO_COMPANY_PK
      );
      this.lstServiceType = lstCommoncode[0];
      this.lstServiceCategory = lstCommoncode[1];
      //this.lstServiceType.unshift({ CODE: "", NAME: "All" });
      //this.modelSearch.P_SERVICE_TYPE = "";
    },
    /*NOTE: */
  },
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
