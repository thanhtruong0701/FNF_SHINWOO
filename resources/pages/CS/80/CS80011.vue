<template>
<DefaultLayout ref="masterLayout" :title-detail="$t('request')">
  <template v-slot:masterAction>
    <v-row :disabled="isProcessing" class="pt-2">
      <v-col md="10" class="py-0">
        <v-row>
          <v-spacer></v-spacer>
          <BaseButton icon_type="sync" :btn_text="$t('refresh_data')" @onclick="onRefreshData" />
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
          <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onReport" />
        </v-row>
      </v-col>

      <v-col md="2" class="py-0">
        <BaseSelect :label="$t('list_report')" v-model="fReports" :lstData="lstReportList" item-text="NAME" item-value="CODE" />
      </v-col>
    </v-row>
  </template>

  <template v-slot:masterFillter>
    <v-row :disabled="isProcessing" class="pt-0">
      <Col26Layout>
        <BaseSelect :label="$t('company')" v-model="fCompanyPK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
      </Col26Layout>
      <Col26Layout>
        <BaseSelect :label="$t('biz_center')" v-model="fBizCenterPK" :lstData="lstBiz" item-text="TEXT" item-value="PK" />
      </Col26Layout>
      <Col16Layout>
        <BaseDatePicker :label="$t('date_from')" v-model="fDATE_FROM" start />
      </Col16Layout>
      <Col16Layout>
        <BaseDatePicker :label="$t('date_to')" v-model="fDATE_TO" default />
      </Col16Layout>

      <Col16Layout>
        <v-text-field :label="$t('consignor')" v-model="fCONSIGNOR" :readonly="_hasValue(fCONSIGNOR_PK)" dense hide-details @keypress.enter="$refs.grdMaster.loadData()">
          <template v-slot:append>
            <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />
            <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
          </template>
        </v-text-field>
      </Col16Layout>

      <Col16Layout>
        <BaseSelect :label="$t('category')" v-model="fCATEGORY_PK" :lstData="lstCategory" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
      </Col16Layout>

      <Col16Layout>
        <BaseInput v-model="fITEM" :label="$t('item')" @keyPressEnter="$refs.grdMaster.loadData()" />
      </Col16Layout>

      <Col16Layout>
        <BaseInput v-model="fRO_NO" :label="$t('ro_no')" @keyPressEnter="$refs.grdMaster.loadData()" />
      </Col16Layout>
      <Col16Layout>
        <BaseDatePicker :label="$t('expired_date_from')" v-model="fEXPIRED_DATE_FROM" />
      </Col16Layout>
      <Col16Layout>
        <BaseDatePicker :label="$t('expired_date_to')" v-model="fEXPIRED_DATE_TO" />
      </Col16Layout>
    </v-row>
  </template>
  <template v-slot:masterBody="{ DataLayout }">
    <DataGridView ref="grdMaster" :header="headerDetail" sel_procedure="CW_SEL_CS80011_1" :filter_paras="[
          fCompanyPK,
          fBizCenterPK,
          fCONSIGNOR,
          fCONSIGNOR_PK,
          fCATEGORY_PK,
          fDATE_FROM,
          fDATE_TO,
          fEXPIRED_DATE_FROM,
          fEXPIRED_DATE_TO,
          fITEM,
          fRO_NO,
        ]" :max_height="DataLayout.masterBodyHeight" @is_process="isProcessing = $event" @onRowPrepared="onRowPrepared" />

    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    <item-group-dialog ref="refItemGroupDialog" @returnItemGroupInfo="callBackData" />
  </template>
  <GwLoading :visible="showLoading" />
</DefaultLayout>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import Col14Layout from "@/components/control/Col14Layout";
import Col24Layout from "@/components/control/Col24Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import ItemGroupDialog from '@/components/dialog/ItemGroupDialog';

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    Col14Layout,
    Col24Layout,
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    ItemGroupDialog
  },
  data: () => ({
    headerDetail: [],
    showLoading: false,
    fCompanyPK: null,
    fBizCenterPK: null,
    fDATE_FROM: null,
    fDATE_TO: null,
    fCONSIGNOR: null,
    fCONSIGNOR_PK: null,
    fCATEGORY_PK: null,
    fITEM: null,
    fRO_NO: null,
    fEXPIRED_DATE_FROM: null,
    fEXPIRED_DATE_TO: null,
    fReports: null,

    lstCompany: [],
    lstBiz: [],
    lstCategory: [],
    lstReportList: [],
    objClick: "",

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,

  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  mounted() {
    this.loadCommentCode();
    this.getReportList();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
    this.initHeader()
  },

  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
      this.loadCategorySearch();
    },
  },

  methods: {
    initHeader() {
      this.headerDetail = [
        { dataField: 'PARTNER_NAME', caption: this.$t('partner_name'), allowEditing: false, allowMerge: true, },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, allowMerge: true, },
        { dataField: 'RO_DATE2', caption: this.$t('ro_date'), allowEditing: false, allowMerge: true, },
        { dataField: 'TRUCK_NO', caption: this.$t('truck_cont_no'), allowEditing: false, allowMerge: true, },
        { dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, allowMerge: true, },
        { dataField: 'GRP_NM', caption: this.$t('grp_nm'), allowEditing: false, allowMerge: true, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, allowMerge: true, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, allowMerge: true, },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, allowMerge: true, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1 },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2 },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3 },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE2', caption: this.$t('expire_date'), allowEditing: false, },
        { dataField: 'MANUFACT_DATE2', caption: this.$t('manufact_date'), allowEditing: false, },
        { dataField: 'TRUCK_NO_D',caption: this.$t('truck_lot_no'), allowEditing: false },
        { dataField: 'CONS_ORDER_NO',caption: this.$t('Cus_Order_No'), allowEditing: false },
        { dataField: 'CONS_ITEM_STATUS',caption: this.$t('status'), allowEditing: false },
        { 
          caption: this.$t('begin'), alignment: 'center', 
          columns: [
            { dataField: 'BEGIN_QTY', caption: this.$t('begin_qty'), allowEditing: false, formatFloat: this.f_num2 },
            { dataField: 'BEGIN_TOTAL_WEIGHT', caption: this.$t('begin_total_weight'), allowEditing: false, formatFloat: this.f_num3 },
          ],
        },
        {
          caption: this.$t('in'), alignment: 'center', 
          columns: [
            { dataField: 'IN_QTY', caption: this.$t('in_qty'), allowEditing: false, formatFloat: this.f_num2 },
            { dataField: 'IN_TOTAL_WEIGHT', caption: this.$t('in_total_weight'), allowEditing: false, formatFloat: this.f_num3 },
          ],
        },
        {
          caption: this.$t('out'), alignment: 'center',
          columns: [
            { dataField: 'OUT_QTY', caption: this.$t('out_qty'), allowEditing: false, formatFloat: this.f_num2 },
            { dataField: 'OUT_TOTAL_WEIGHT', caption: this.$t('out_total_weight'), allowEditing: false, formatFloat: this.f_num3 },
          ],
        },
        {
          caption: this.$t('end'), alignment: 'center',
          columns: [
            { dataField: 'END_QTY', caption: this.$t('end_qty'), allowEditing: false, formatFloat: this.f_num2 },
            { dataField: 'END_TOTAL_WEIGHT', caption: this.$t('end_total_weight'), allowEditing: false, formatFloat: this.f_num3 },
          ],
        }
      ]
    },
    onRowPrepared(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },

    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
    },

    async loadCategorySearch() {
      this.isProcessing = true;
      this.lstCategory = await this._getItemGroup(this.fCompanyPK);
      this.isProcessing = false;
    },

    async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS80011"] //type array[]
      };
      this.lstReportList = await this._dsoCall(dso, "select", false);
      if (this.lstReportList.length > 0) {
        this.fReports = this.lstReportList[0].CODE;
      }
    },
    onPopup(obj) {
      this.objClick = obj;
      switch (obj) {
        case 'CUSTOMER01':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'CATEGORY01':
          this.$refs.refItemGroupDialog.dialogIsShow = true;
          break;
      }
    },

    callBackData(item) {
      if (item) {
        switch (this.objClick) {
          case 'CUSTOMER01':
            this.fCONSIGNOR_PK = item.PK;
            this.fCONSIGNOR = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            break;
        }
      }
    },

    onClearData(obj) {
      switch (obj) {
        case 'CUSTOMER01':
          this.fCONSIGNOR = "";
          this.fCONSIGNOR_PK = "";
          break;

      }

    },

    async onRefreshData() {
      this.showLoading = true;
      if (await this._dsoCall({
          type: "process",
          updpro: "CW_GET_DAILY_WMS_DATA_F",
          para: [null]
        }, "process", false)) {
        this.showNotification("success", "Information", this.$t("success"));
      }
      this.showLoading = false;
    },

    async onReport() {
      if (!this._hasValue(this.fCONSIGNOR_PK)) {
        this.showNotification("danger", this.$t("please_select_one_consignor"), "", 4000);
        return;
      }
      let p_param = [
        this.fCompanyPK,
        this.fBizCenterPK,
        this.fCONSIGNOR,
        this.fCONSIGNOR_PK,
        this.fCATEGORY_PK,
        this.fDATE_FROM,
        this.fDATE_TO,
        this.fEXPIRED_DATE_FROM,
        this.fEXPIRED_DATE_TO,
        this.fITEM,
        this.fRO_NO,
      ];
      let report_no = this.fReports;
      let report_path = "";
      let report_name = "";
      let report_name_ext = "xlsx";
      let excel = [];

      switch (report_no) {
        case "01":
          report_path = "report/CS/80/rpt_CS80011_01.xlsx";
          report_name = "rpt_CS80011_01." + report_name_ext;
          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:O3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:O7",
                proc: "CW_RPT_CS80011_01_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              //startRow: 10, proc: "CW_RPT_CS80011_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true   } } 
              startRow: 10,
              proc: "CW_RPT_CS80011_01_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true,
                  name: 'Arial',
                  family: 4,
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];
          break;

        case "02":
          report_path = "report/CS/80/rpt_CS80011_02.xlsx";
          report_name = "rpt_CS80011_02." + report_name_ext;

          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:O3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:O7",
                proc: "CW_RPT_CS80011_01_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 10,
              proc: "CW_RPT_CS80011_02_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true
                }
              }
            }],
          }, ];
          break;

        case "03":
          report_path = "report/CS/80/rpt_CS80011_03.xlsx";
          report_name = "rpt_CS80011_03." + report_name_ext;

          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:O3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:O7",
                proc: "CW_RPT_CS80011_01_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 10,
              proc: "CW_RPT_CS80011_03_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true
                }
              }
            }],
          }, ];

          break;
        case "04":
          report_path = "report/CS/80/rpt_CS80011_04.xlsx";
          report_name = "rpt_CS80011_04." + report_name_ext;

          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:O3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:O7",
                proc: "CW_RPT_CS80011_01_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 9,
              proc: "CW_RPT_CS80011_04_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];

          break;
        case "05":
          report_path = "report/CS/80/rpt_CS80011_05.xlsx";
          report_name = "rpt_CS80011_05." + report_name_ext;

          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:O3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:O7",
                proc: "CW_RPT_CS80011_01_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 9,
              proc: "CW_RPT_CS80011_05_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];

          break;

        case "06":
          report_path = "report/CS/80/rpt_CS80011_06.xlsx";
          report_name = "rpt_CS80011_06." + report_name_ext;

          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:T3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:T7",
                proc: "CW_RPT_CS80011_01_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 10,
              proc: "CW_RPT_CS80011_06_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];

          break;

        case "07":
          report_path = "report/CS/80/rpt_CS80011_07.xlsx";
          report_name = "rpt_CS80011_07." + report_name_ext;

          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:T3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A6:T7",
                proc: "CW_RPT_CS80011_07_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 9,
              proc: "CW_RPT_CS80011_07_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["RO_NO", "RO_DATE"],
              subStyle: {
                font: {
                  bold: true
                }
              }
            }],
          }, ];

          break;

        case "08":
          report_path = "report/CS/80/rpt_CS80011_08.xlsx";
          report_name = "rpt_CS80011_08.xlsx";

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:K3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
                }, //header
                {
                  range: "A6:K6",
                  proc: "CW_RPT_CS80011_08_1_NOCACHE",
                  params: [...p_param]
                }, //master
              ],
              insertRows: [{
                startRow: 9,
                proc: "CW_RPT_CS80011_08_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                subStyle: {
                  font: {
                    bold: true
                  },
                  fill: {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: {
                      argb: 'FFE599'
                    },
                    bgColor: {
                      argb: 'FFE599'
                    }
                  }
                }
              }],
            },
          ];

          break;

        case "09":
          report_path = "report/CS/80/rpt_CS80011_09.xlsx";
          report_name = "rpt_CS80011_09." + report_name_ext;
          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:O3",
                proc: "CW_RPT_BUSPLACE_INFO",
                params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
              }, //header
              {
                range: "A4:O7",
                proc: "CW_RPT_CS80011_09_1_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 10,
              proc: "CW_RPT_CS80011_09_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true,
                  name: 'Arial',
                  family: 4,
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];
          break;

        case "10":
          report_path = "report/CS/80/rpt_CS80011_10.xlsx";
          report_name = "rpt_CS80011_10." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:Y3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [this.fBizCenterPK],imageColumns: ["COM_PIC"]
                }, //header
                {
                  range: "A4:Y7",
                  proc: "CW_RPT_CS80011_10_1_NOCACHE",
                  params: [...p_param]
                }, //master
              ],
              insertRows: [{
                startRow: 9,
                proc: "CW_RPT_CS80011_10_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                subStyle: {
                  font: {
                    bold: true
                  }
                }
              }],
            },
          ];

          break;

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }

    },

  },
};
</script>
