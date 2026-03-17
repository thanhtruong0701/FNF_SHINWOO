<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <BaseTabs>
    <BaseTab :name="$t('tab_scan')">
      <v-row dense>
        <v-card class="pa-2 pt-0">
          <v-col :cols="cols_right2">
            <v-row dense>
              <v-col md="3" class="pt-2">
                <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_process')" :lstData="process_list" v-model="selected_process"></BaseSelect>
              </v-col>
              <v-col md="2" class="pt-2">
                <BaseDatePicker null v-model="slip_date" default :label="$t('slip_date')" class="px-0"></BaseDatePicker>
              </v-col>
              <v-col md="2" class="pt-2">
                <v-text-field ref="refLoc" :label="$t('scan_loc')" v-model="txtLoc" @keypress.enter="onClickButton('loc')" @click="clearTxtLoc" dense hide-details />
              </v-col>
              <v-col md="3" class="pt-2">
                <v-text-field ref="refBarcode" :label="$t('scan_br')" autofocus v-model="txtScanBc" @keypress.enter="onClickButton('generate')" dense hide-details />
              </v-col>
              <v-col md="2" class="pt-2">
              </v-col>
            </v-row>
            <v-row dense>
              <v-col md="4">
                <b class="textColor1">{{ this.$t("valid_barcodes") }}</b>
              </v-col>
              <v-col md="2">
                <b>{{ $t("sum_bc_qty") }}:</b>&nbsp;<b class="textColor2">{{ this.txtSumBcQty }}
                </b>
              </v-col>
              <v-col md="4">
                <b>{{ $t("sum_qty") }}:&nbsp; </b><b class="textColor2">{{ this.txtSumQty }}</b>
              </v-col>
              <v-col md="2">
                <div class="d-flex justify-center">
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('detele')" />
                  <BaseButton icon_type="save" :btn_text="$t('make_prod_income')" :disabled="isProcessing" @onclick="onClickButton('save')" />
                </div>
              </v-col>
            </v-row>
            <v-row dense>
              <!-- <BaseGridView column-resizing-mode="widget" ref="grdDetail01" :setting="true" :multiselect="true" :height="heightGrdDetail02" :header="headerDetail01" sel_procedure="notavailable" :filter_paras="[
                  objMaster.MasterPK,
                ]">
                </BaseGridView> -->
              <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="notavailable" :auto_load="false" :max_height="heightGrdDetail02" :filter_paras="[txtScanBc]" :header="headerDetail01" upd_procedure="LG_UPD_5030011_3" :update_paras="paraGrdDetail2" :select_mode="'Multiple'" />
            </v-row>
            <v-row dense>
              <v-col md="4">
                <b class="textColor2">{{ this.$t("invalid_barcodes") }}</b>
              </v-col>
              <v-col md="2">
                <b>{{ $t("sum_bc_qty") }}:</b>&nbsp;<b class="textColor2">{{ this.txtSumBcQtyErr }}
                </b>
              </v-col>
              <v-col md="4">
                <b>{{ $t("sum_qty") }}:&nbsp; </b><b class="textColor2">{{ this.txtSumQtyErr }}</b>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col md="12" class="py-1">
                <!-- <BaseGridView column-resizing-mode="widget" ref="grdDetail02" :setting="true" :multiselect="true" :height="heightGrdDetail02" :header="headerDetail01" sel_procedure="notavailable" :filter_paras="[
                  objMaster.MasterPK,
                ]">
                  </BaseGridView> -->
                <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="notavailable" :auto_load="false" :max_height="heightGrdDetail02" :filter_paras="[txtScanBc]" :header="headerDetail01" :select_mode="'Single'" />
              </v-col>
            </v-row>
          </v-col>
        </v-card>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_checking')">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12">
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between">
              <v-col md="2" class="pt-2">
                <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_process')" :lstData="process_list" v-model="tab01.P_WORK_PROCESS_PK"></BaseSelect>
              </v-col>
              <v-col md="1" class="pt-2">
                <BaseDatePicker :label="$t('prod_date_from')" v-model="tab01.P_PRO_DATE_FROM" start />
              </v-col>
              <v-col md="1" class="pt-2">
                <BaseDatePicker :label="$t('prod_date_to')" v-model="tab01.P_PRO_DATE_TO" default />
              </v-col>

              <v-col md="2" class="pt-2">
                <BaseInput :label="$t('pallet_no')" v-model="tab01.P_ITEM_BC" @keyPressEnter="onClickButton('btnSearch11')" />
              </v-col>
              <v-col md="2" class="pt-2">
                <BaseInput :label="$t('item_search')" v-model="tab01.P_ITEM_SEARCH" @keyPressEnter="onClickButton('btnSearch11')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <i style="color: red">{{ $t("rows") }} : {{ this.returnRows1 }}
                </i>
              </v-col>
              <v-col md="3" class="pt-0" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch11')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel_and_delete')" :disabled="isProcessing" @onclick="onClickButton('btnCancel01')" />
                </v-row>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView column-resizing-mode="widget" ref="grdDetail11" sel_procedure="LG_SEL_4080110_TAB01_01_NOCACHE" upd_procedure="" @setDataSource="onAfterLoad('1')" @cellClick="OncellClickGridDetail11" select_mode="Multiple" :auto_load="false" :max_height="heightGrdDetail02" :filter_paras="[ tab01.P_WORK_PROCESS_PK, tab01.P_PRO_DATE_FROM, tab01.P_PRO_DATE_TO, tab01.P_ITEM_BC , tab01.P_ITEM_SEARCH ]" :update_paras="['PK']" :header="headerDetail02" />
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView column-resizing-mode="widget" ref="grdDetail12" sel_procedure="LG_SEL_4080110_TAB01_02_NOCACHE" upd_procedure="" @setDataSource="onAfterLoad('2')" select_mode="Single" :auto_load="false" :max_height="heightGrdDetail02" :filter_paras="[ tab01.P_WORK_PROCESS_PK, tab01.P_TLG_PA_PACKAGES_PK, tab01.P_PRO_DATE_FROM, tab01.P_PRO_DATE_TO ]" :update_paras="['PK']" :header="headerDetail04" />
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_loss_scan_history')">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12">
          <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between">
              <v-col md="2" class="pt-2">
                <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_process')" :lstData="process_list" v-model="tab03.P_WORK_PROCESS_PK"></BaseSelect>
              </v-col>
              <v-col md="2" class="pt-2">
                <BaseDatePicker :label="$t('scan_date_from')" v-model="tab03.P_PRO_DATE_FROM" start />
              </v-col>
              <v-col md="2" class="pt-2">
                <BaseDatePicker :label="$t('scan_date_to')" v-model="tab03.P_PRO_DATE_TO" default />
              </v-col>

              <v-col md="2" class="pt-2">
                <BaseInput :label="$t('pallet_no')" v-model="tab03.P_ITEM_BC" @keyPressEnter="onClickButton('btnSearch31')" />
              </v-col>

              <v-col md="1" class="pt-0">
                <i style="color: red">{{ $t("rows") }} : {{ this.returnRows3 }}
                </i>
              </v-col>
              <v-col md="3" class="pt-0" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch31')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete03')" />
                </v-row>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView column-resizing-mode="widget" ref="grdDetail31" sel_procedure="LG_SEL_4080110_TAB03_01_NOCACHE" upd_procedure="" @setDataSource="onAfterLoad('3')" select_mode="Multiple" :auto_load="false" :max_height="heightGrdDetail03" :filter_paras="[ tab03.P_WORK_PROCESS_PK, tab03.P_PRO_DATE_FROM, tab03.P_PRO_DATE_TO, tab03.P_ITEM_BC ]" :update_paras="['PK']" :header="headerDetail05" />
        </v-col>
      </v-row>

    </BaseTab>
  </BaseTabs>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
import ConfirmDialog from '@/components/dialog/ConfirmDialog';
import AlertDialog from '@/components/dialog/AlertDialog';

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    ConfirmDialog,
    AlertDialog
  },

  data: () => ({
    headerDetail04: [],
    headerDetail05: [],
    headerDetail02: [],
    headerDetail01: [],
    slip_date: null,
    dialogIsShow: false,
    cols_right2: 12,
    txtScanBc: "",
    txtLoc: "",
    txtLocShowIn: "warehouse",
    paraGrdDetail2: ["PK", "ITEM_BC", "BC_QTY", "BC_SEQ", "LOT_NO", "YYYYMMDD"],
    txtSumBcQty: 0,
    txtSumQty: 0,
    txtSumBcQtyErr: 0,
    txtSumQtyErr: 0,
    txtRandPointID: 0,
    txtRandExecKey: 0,
    txtLocPK: 0,
    txtChkRefresh: 0,

    process_list: null,
    selected_process: null,

    dataList: {
      lstCompany1: [],
    },

    returnRows1: 0,
    returnRows3: 0,

    tab01: {
      P_WORK_PROCESS_PK: null,
      P_PRO_DATE_FROM: "",
      P_PRO_DATE_TO: "",
      P_SEARCH_TYPE: "",
      P_ITEM_BC: "",
      P_ITEM_SEARCH: "",
      P_TLG_PA_PACKAGES_PK: null
    },
    tab03: {
      P_WORK_PROCESS_PK: null,
      P_PRO_DATE_FROM: "",
      P_PRO_DATE_TO: "",
      P_SEARCH_TYPE: "",
      P_ITEM_BC: "",
      P_ITEM_SEARCH: "",
      P_TLG_PA_PACKAGES_PK: null
    },
  }),

  async created() {
    this.onCreateRand();
    this.initHeader();
    this.getWorkProcess();
  },

  watch: {
    async dialogIsShow(val) {
      if (val) {
        // if (this.objMaster.WHPK != 0) { // nếu WH là casting workshop thì loc chỉ có 1 là CASTING WORKSHOP
        //     const res1 = await this._callProcedure(
        //       "LG_5040046_CHECK_LOC_FR_WH",
        //       [this.objMaster.WHName]
        //     );
        //     if (res1.length > 0) {
        //       this.txtLocPK = res1[0].PK;
        //       this.txtLoc = res1[0].LOC_ID + " - " + res1[0].LOC_NAME;
        //       setTimeout(() => {
        //         this.$refs.refBarcode.focus();
        //       }, 10);
        //     } else {
        //       setTimeout(() => {
        //         this.$refs.refLoc.focus();
        //       }, 20);
        //     }
        //   } else {
        //     setTimeout(() => {
        //       this.$refs.refLoc.focus();
        //     }, 20);
        //   }

        this.onCreateRand();
        this.initHeader();
        this.txtChkRefresh = 0;
      } else {
        this.onDelete("");
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail02() {
      return this.windowHeight * 0.3;
    },
    heightGrdDetail03() {
      return this.windowHeight * 0.7;
    },
  },

  methods: {

    async getWorkProcess() {
      let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
      this.process_list = workProcessData
      //  this.selected_process.unshift({ PK:'', TEXT:this.$t("select_all") });
      this.selected_process = 65; //workProcessData[0].PK 
      this.tab01.P_WORK_PROCESS_PK = 65;
      this.tab03.P_WORK_PROCESS_PK = 65;

    },

    onAfterLoad(id) {
      switch (id) {
        case "1":
          this.returnRows1 = this.$refs.grdDetail11.getDataSource().length;
          break;
        case "3":
          this.returnRows3 = this.$refs.grdDetail31.getDataSource().length;
          break;
      }
    },

    OncellClickGridDetail11(e) {
      this.tab01.P_TLG_PA_PACKAGES_PK = e.data.TLG_PA_PACKAGES_PK;
      this.$refs.grdDetail12.loadData();
    },

    clearTxtLoc() {
      this.txtLoc = "";
    },
    onCreateRand() {
      this.txtRandPointID =
        new Date().getTime().toString() +
        (parseInt(Math.random() * 1000) + 1).toString();
      this.txtRandExecKey =
        new Date().getTime().toString() +
        (parseInt(Math.random() * 1000) + 1).toString();
    },
    onClosePopup() {
      this.dialogIsShow = false;
      this.$refs.grdDetail01.Clear();
      this.$refs.grdDetail02.Clear();
      this.txtLocPK = 0;
      this.txtScanBc = "";
      this.txtLoc = "";
      this.txtSumBcQty = 0;
      this.txtSumQty = 0;
      this.txtRandExecKey = 0;
      // this.txtRandPointID = 0;
      this.$refs.refLoc.focus();
      this.$emit("refresh", this.txtChkRefresh);
    },
    onClickCell(cell) {
      // this.itemCell = cell.data;
    },
    onDblClickCell(row) {
      // let _data = [row.data];
      // this.$emit("callBackData", _data);
      // this.dialogIsShow = false;
    },
    async onDelete(item) {
      const res3 = await this._callProcedure(
        "LG_PRO_4080110_CLEAR",
        [item, this.txtRandPointID]
      );
      if (res3.length > 0) {
        this.showNotification(
          res3[0].STATUS == "1" ? "success" : "warning",
          res3[0].STATUS == "1" ?
          this.$t("delete_success") :
          this.$t("delete_err"),
          "",
          4000
        );
      }
    },

    async onClickButton(action) {
      switch (action) {
        case "generate":
          if (this.txtScanBc == "") {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          } else {
            const arr = this.$refs.grdDetail01.getDataSource();
            let obj = {};
            let checkDuplicate = false;
            arr.forEach((ee1) => {
              if (this.txtScanBc == ee1.ITEM_BC) {
                checkDuplicate = true;
                obj = ee1;
              }
            });
            if (checkDuplicate) {
              this.showNotification(
                "danger",
                this.$t("BARCODE DUPPLICATE", "", 4000)
              );
              let arr2 = this.$refs.grdDetail02.getDataSource();
              let chk2 = false;
              arr2.forEach((ee2) => {
                if (this.txtScanBc == ee2.ITEM_BC) {
                  chk2 = true;
                }
              });
              if (chk2) {
                this.txtScanBc = "";
                this.$refs.refBarcode.focus();
              } else {
                const randPK = parseInt(Math.random() * 1000);
                this.$refs.grdDetail02.addRowStruct({
                  PK: randPK,
                  ITEM_BC: obj.ITEM_BC,
                  ITEM_CODE: obj.ITEM_CODE,
                  ITEM_NAME: obj.ITEM_NAME,
                  QTY: obj.QTY,
                  RO_NO: obj.RO_NO,
                  LOT_NO: obj.LOT_NO,
                  INCOME_DT: obj.INCOME_DT,
                  STATUS_NM: "BARCODE DUPPLICATE",
                  WHLOC_OUT_NAME: obj.WHLOC_OUT_NAME,
                  WHLOC_IN_NAME: obj.WHLOC_IN_NAME,
                });
                // calculator sum item NOTOK
                const arr = this.$refs.grdDetail02.getDataSource();
                this.txtSumQtyErr = arr.length;
                let total = 0;
                arr.forEach((ee1) => {
                  if (ee1.QTY == null) {
                    ee1.QTY = 0;
                  }
                  total += parseInt(ee1.QTY);
                });
                this.txtSumBcQtyErr = total;
                this.txtScanBc = "";
                this.$refs.refBarcode.focus();
              }
            } else {

              if (this.txtLocPK != 0) {
                const res = await this._callProcedure(
                  "LG_PRO_4080110_UPLOAD",
                  [
                    //this.objMaster.MasterPK,
                    this.selected_process,
                    this.txtScanBc,
                    this.txtRandPointID,
                    this.txtLocPK,
                    this.slip_date
                  ]
                );
                if (res.length > 0) {
                  if (res[0].STATUS == `000`) {
                    for (let i = 0; i < res.length; i++) {

                      let randPK = parseInt(Math.random() * 1000);
                      this.$refs.grdDetail01.addRowStruct({
                        PK: randPK,
                        ITEM_BC: res[i].ITEM_BC,
                        ITEM_CODE: res[i].ITEM_CODE,
                        ITEM_NAME: res[i].ITEM_NAME,
                        QTY: res[i].QTY,
                        MAP_QTY: res[i].MAP_QTY,
                        RO_NO: res[i].RO_NO,
                        LOT_NO: res[i].LOT_NO,
                        INCOME_DT: res[i].INCOME_DT,
                        STATUS_NM: res[i].STATUS_NM,
                        WHLOC_OUT_NAME: res[i].WHLOC_OUT_NAME,
                        WHLOC_IN_NAME: res[i].WHLOC_IN_NAME,
                      });
                    }
                    // calculator sum item OK
                    const arr = this.$refs.grdDetail01.getDataSource();
                    this.txtSumQty = arr.length;
                    let total = 0;
                    arr.forEach((ee1) => {
                      if (ee1.QTY == null) {
                        ee1.QTY = 0;
                      }
                      total += parseInt(ee1.QTY);
                    });
                    this.txtSumBcQty = total;
                  } else {
                    if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
                      this.showNotification(
                        "danger",
                        res[0].STATUS_NM,
                        "",
                        4000
                      );
                    }
                    let arr2 = this.$refs.grdDetail02.getDataSource();
                    let chk2 = false;
                    arr2.forEach((ee2) => {
                      if (this.txtScanBc == ee2.ITEM_BC) {
                        chk2 = true;
                      }
                    });
                    if (chk2) {
                      this.txtScanBc = "";
                      this.$refs.refBarcode.focus();
                    } else {
                      const randPK = parseInt(Math.random() * 1000);
                      if (res[0].ITEM_BC != null && res[0].ITEM_BC != "") {
                        this.$refs.grdDetail02.addRowStruct({
                          PK: randPK,
                          ITEM_BC: res[0].ITEM_BC,
                          ITEM_CD: res[0].ITEM_CODE,
                          ITEM_NM: res[0].ITEM_NAME,
                          QTY: res[0].QTY,
                          MAP_QTY: res[0].MAP_QTY,
                          RO_NO: res[0].RO_NO,
                          LOT_NO: res[0].LOT_NO,
                          INCOME_DT: res[0].INCOME_DT,
                          STATUS_NM: res[0].STATUS_NM,
                          WHLOC_OUT_NAME: res[0].WHLOC_OUT_NAME,
                          WHLOC_IN_NAME: res[0].WHLOC_IN_NAME,
                        });
                        // calculator sum item NOTOK
                        const arr = this.$refs.grdDetail02.getDataSource();
                        this.txtSumQtyErr = arr.length;
                        let total = 0;
                        arr.forEach((ee1) => {
                          if (ee1.QTY == null) {
                            ee1.QTY = 0;
                          }
                          total += parseInt(ee1.QTY);
                        });
                        this.txtSumBcQtyErr = total;
                      }
                      this.txtScanBc = "";
                      this.$refs.refBarcode.focus();
                    }
                  }
                  this.txtScanBc = "";
                  this.$refs.refBarcode.focus();
                }
              } else {
                this.showNotification(
                  "danger",
                  this.$t("please_scan_loc_first"),
                  "",
                  4000
                );
                this.txtScanBc = "";
                this.$refs.refLoc.focus();
              }

            }
            this.txtScanBc = "";
            this.$refs.refBarcode.focus();
          }

          break;
        case "loc":
          const res4 = await this._callProcedure(
            "GSF20_LG_MPOS_PRO_LOC_CHECK2",
            [this.txtLoc]
          );
          if (res4.length > 0) {
            this.showNotification(
              res4[0].STATUS == "0" ? "success" : "warning",
              res4[0].STATUS_NM,
              "",
              4000
            );
            if (res4[0].STATUS == "0") {
              this.txtLocPK = res4[0].LOC_PK;
              this.txtLoc = res4[0].LOC_ID + " - " + res4[0].LOC_NAME;
              this.$refs.refBarcode.focus();
            } else {
              this.txtLoc = "";
              this.$refs.refLoc.focus();
            }
          }
          break;
        case "detele":
          const rowSel = this.$refs.grdDetail01.getSelectRowsData();
          this.$refs.grdDetail01.deleteRows();
          this.onDelete(rowSel[0].ITEM_BC);
          break;
        case "save":
          const dso = {
            type: "process",
            updpro: "LG_PRO_4080110_MSLIP",
            para: [
              this.selected_process,
              this.txtRandExecKey,
              this.txtRandPointID,
              this.txtLocPK,
              this.slip_date
            ],
          };
          let res2 = await this._dsoCall(dso, action, false);
          if (res2) {
            this.showNotification(
              res2[0].STATUS == "1" ? "success" : "warning",
              res2[0].STATUS_NM,
              "",
              4000
            );
            this.txtChkRefresh = 1;
          }
          // // this.txtLocPK = this.objMaster.WHPK;
          // const res2 = await this._callProcedure(
          //   "LG_PRO_4080110_MSLIP",
          //   [
          //     this.selected_process,
          //     this.txtRandExecKey,
          //     this.txtRandPointID,
          //     this.txtLocPK,
          //     this.slip_date
          //   ]
          // );
          // if (res2.length > 0) {
          //   this.showNotification(
          //     res2[0].STATUS == "1" ? "success" : "warning",
          //     res2[0].STATUS_NM,
          //     "",
          //     4000
          //   );
          //   this.txtChkRefresh = 1;
          // }

          this.onCreateRand();
          this.$refs.grdDetail01.Clear();
          this.$refs.grdDetail02.Clear();
          break;

        case "btnSearch11":
          this.$refs.grdDetail11.loadData();
          break;
        case "btnCancel01":
          if (this.$refs.grdDetail11.getSelectRowsData().length > 0) {
            this.objClick = "btnCancel";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel_and_delete_this_datas"));
          } else {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_select_detail_first");
          }
          break;

        case "btnSearch31":
          this.$refs.grdDetail31.loadData();
          break;
        case "btnDelete03":
          if (this.$refs.grdDetail31.getSelectRowsData().length > 0) {
            this.objClick = "btnDelete03";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_this_scan_his_datas"));
          } else {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_select_detail_first");
          }
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnCancel":
              this.onCancelDelete("CANCEL");
              break;
            case "btnDelete03":
              this.onDelete03('DELETE');
              break;
          }
      }
    },

    async onCancelDelete(action) {
      let selectedData = this.$refs.grdDetail11.getSelectRowsData();
      let pks = selectedData.map(q => {
        return q["TLG_PA_PACKAGES_PK"];
      }).join('/');

      const dso = {
        type: "process",
        updpro: "LG_PRO_4080110_TAB01_01",
        para: [this.tab01.P_WORK_PROCESS_PK, pks],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.$refs.grdDetail11.loadData();
        this.$refs.grdDetail12.Clear();
      }
    },

    async onDelete03(action) {
      let selectedData = this.$refs.grdDetail31.getSelectRowsData();
      let pks = selectedData.map(q => {
        return q["PK"];
      }).join('/');

      const dso = {
        type: "process",
        updpro: "LG_PRO_4080110_TAB03_01",
        para: [pks],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.$refs.grdDetail31.loadData();
      }
    },

    async getDataList() {},
    initHeader() {
      this.headerDetail05 = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'TLG_PA_PACKAGES_PK', caption: 'TLG_PA_PACKAGES_PK', allowEditing: false, visible: false },
        { dataField: 'ITEM_BC', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'BC_QTY', caption: this.$t('pallet_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'CRT_BY', caption: this.$t('scan_by'), allowEditing: false, },
        { dataField: 'CRT_DT', caption: this.$t('scan_dt'), allowEditing: false, },
      ]
      this.headerDetail04 = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'TLG_PA_PACKAGES_PK', caption: 'TLG_PA_PACKAGES_PK', allowEditing: false, visible: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false, },
        { dataField: 'PROD_DATE', caption: this.$t('prod_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'LINE_NAME', caption: this.$t('line_name'), allowEditing: false, },
        { dataField: 'WH_NAME', caption: this.$t('wh_name'), allowEditing: false, },
        { dataField: 'ITEM_BC', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false, visible: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'BC_QTY', caption: this.$t('pallet_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'OUT_SLIP_NO', caption: this.$t('out_slip_no'), allowEditing: false },
        { dataField: 'LOC_ID', caption: this.$t('Location'), allowEditing: false },
        { dataField: 'CRT_BY', caption: this.$t('crt_by'), allowEditing: false, },
    ]
      this.headerDetail02 = [
        { dataField: 'TLG_PB_WORK_PROCESS_PK', caption: 'TLG_PB_WORK_PROCESS_PK', allowEditing: false, visible: false },
        { dataField: 'TLG_PA_PACKAGES_PK', caption: 'TLG_PA_PACKAGES_PK', allowEditing: false, visible: false },
        { dataField: 'ITEM_BC', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'WP_NAME', caption: this.$t('work_process'), allowEditing: false, },
        { dataField: 'TRANSFER_YN', caption: this.$t('transfer_yn'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'BC_QTY', caption: this.$t('pallet_qty'), allowEditing: false, formatFloat: 0, summaryType: 'sum'  },
        { dataField: 'PROD_DATE', caption: this.$t('prod_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'WI_NO', caption: this.$t('wi_no'), allowEditing: false, },
        { dataField: 'CRT_BY', caption: this.$t('crt_by'), allowEditing: false, },
      ]
      this.headerDetail01 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "ITEM_BC", caption: this.$t("item_bc"), width: 120, allowEditing: false, visible: true, },
        { dataField: "QTY", caption: this.$t("bc_qty"), width: 120, allowEditing: false, visible: true, },
        { dataField: "MAP_QTY", caption: this.$t("map_qty"), width: 120, allowEditing: false, visible: true, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, visible: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 200, allowEditing: false, visible: true, },
        { dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, visible: true, },
        { dataField: "WHLOC_OUT_NAME", caption: this.$t("loc_out_nm"), width: 120, allowEditing: false, visible: false, },
        { dataField: "WHLOC_IN_NAME", caption: this.$t("loc_in_nm"), width: 120, allowEditing: false, },
      ];
    },
  },
};
</script>

<style>
.textColor1 { color: #0091ea; }
.textColor3 { color: #0091ea; }
.textColor2 { color: #ff0000; }
</style>
