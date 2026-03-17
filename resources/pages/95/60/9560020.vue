<template>
  <v-container fluid class="px-0 pt-1">
    <v-row dense>
      <v-col md="3" sm="12">
        <v-row dense>
          <v-col md="6" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('from')"
              :defaultType="'startOfMonth'"
              @returnValue="modelVal.dtFrom = $event"
              :inputValue="modelVal.dtFrom"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="6" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('to')"
              :defaultType="'today'"
              @returnValue="modelVal.dtTo = $event"
              :inputValue="modelVal.dtTo"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="12" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('slip_no')"
              v-model="modelVal.txtSlipNoSearch"
            >
            </v-text-field>
          </v-col>
          <v-col md="10" sm="10">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('mold_id')"
              v-model="modelVal.txtMoldIDSearch"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="2">
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  :color="currentTheme"
                  :loading="isProcessing"
                  @click="onClick('search_master')"
                  v-on="on"
                >
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("search") }}</span>
            </v-tooltip>
          </v-col>
          <v-col md="12" sm="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="dataGridMaster"
              :auto_load="false"
              @is_process="isProcessing = $event"
              select_mode="Single"
              :max_height="this.windowHeight + 705"
              :header="this.dataList.headerGridMaster"
              @cellClick="onCellClickMaster"
              sel_procedure="LG_SEL_9560020_1"
              :filter_paras="[
                this.modelVal.dtFrom,
                this.modelVal.dtTo,
                this.modelVal.txtSlipNoSearch,
                this.modelVal.txtMoldIDSearch,
              ]"
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col md="9" sm="12">
        <v-row dense>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('slip_no')"
              v-model="modelVal.txtSlipNo"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <DatePicker
              dense
              hide-details
              :label="$t('slip_dt')"
              :defaultType="'today'"
              @returnValue="modelVal.dtSlip = $event"
              :inputValue="modelVal.dtSlip"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('pr_no')"
              v-model="modelVal.txtPRNo"
            ></v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              persistent-hint
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('mold_id')"
              v-model="modelVal.txtMoldID"
              @dblclick="onDblClick('mold_id')"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-select
              dense
              hide-details
              :label="$t('receiving_department')"
              item-value="CODEKEY"
              item-text="CODEDESC"
              :items="dataList.receivingDepartmentList"
              v-model="modelVal.lstReceDepart"
              :disabled="isProcessing"
              :loading="isProcessing"
            ></v-select>
          </v-col>
          <v-col md="1" sm="12" class="text-center mt-3">
            <b style="color: red">{{ this.modelVal.status }}</b>
          </v-col>
          <v-col md="3" sm="12" class="text-center">
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  color="success"
                  :loading="isProcessing"
                  @click="onClick('submit')"
                  v-on="on"
                >
                  <v-icon>mdi-check-bold</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("submit") }}</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  color="success"
                  :loading="isProcessing"
                  @click="onClick('add')"
                  v-on="on"
                >
                  <v-icon>mdi-plus-thick</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("add") }}</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  color="error"
                  :loading="isProcessing"
                  @click="onClick('delete')"
                  v-on="on"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("delete") }}</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  color="primary"
                  :loading="isProcessing"
                  @click="onClick('save')"
                  v-on="on"
                >
                  <v-icon>mdi-content-save</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("save") }}</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  color="success"
                  :loading="isProcessing"
                  @click="onClick('report')"
                  v-on="on"
                >
                  <v-icon>mdi-file-excel</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("report") }}</span>
            </v-tooltip>
          </v-col>
          <v-col md="12" sm="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="dataGridDetail1"
              :auto_load="false"
              select_mode="MultipleHideBox"
              :max_height="this.windowHeight + 350"
              :header="this.dataList.headerGridDetail1"
              sel_procedure="LG_SEL_9560020_D1"
              upd_procedure="LG_UPD_9560020_D1"
              :filter_paras="[this.modelVal.PKM]"
              :update_paras="[
                'PK',
                'THR_EMPLOYEE_PK',
                'PR_DT',
                'PR_NO',
                'SPECIFICATION',
                'PR_QTY',
                'ORDER_QTY',
                'DELIVERY_REQUEST',
                'DESCRIPTION',
                'TLG_IT_ITEM_PK',
                'TLG_PO_PR_M_PK',
                'TLG_PO_PR_D_PK',
                'TLG_TOOL_PO_M_PK',
              ]"
            />
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('rfq_no')"
              v-model="modelVal.txtRFQNo"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('customer')"
              v-model="modelVal.txtCustomer"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('drawing_number')"
              v-model="modelVal.txtDrawingNumber"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('rev')"
              v-model="modelVal.txtREV"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('raw_material')"
              v-model="modelVal.txtRAWMaterial"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('fot_from')"
              :defaultType="'today'"
              @returnValue="modelVal.dtFOTFrom = $event"
              :inputValue="modelVal.dtFOTFrom"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="1" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('fot_to')"
              :defaultType="'today'"
              @returnValue="modelVal.dtFOTTo = $event"
              :inputValue="modelVal.dtFOTTo"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="1" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('ppap_from')"
              :defaultType="'today'"
              @returnValue="modelVal.dtPPAPFrom = $event"
              :inputValue="modelVal.dtPPAPFrom"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="1" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('ppap_to')"
              :defaultType="'today'"
              @returnValue="modelVal.dtPPAPTo = $event"
              :inputValue="modelVal.dtPPAPTo"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('part_number_part_name')"
              v-model="modelVal.txtPartNo"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('mold_reduction_status')"
              v-model="modelVal.txtReductionStatus"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              readonly
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('ppap_level')"
              v-model="modelVal.txtPPAPLevel"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('relevant_laws_customer_requirements')"
              v-model="modelVal.txtRelevantLaws"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('other')"
              v-model="modelVal.txtOther"
            >
            </v-text-field>
          </v-col>
          <v-col md="2" sm="12">
            <v-select
              dense
              hide-details
              :label="$t('the_type_of_development')"
              item-value="CODEKEY"
              item-text="CODEDESC"
              :items="dataList.typeDevelopmentList"
              v-model="modelVal.lstTypeDevelopment"
              :disabled="isProcessing"
              :loading="isProcessing"
            ></v-select>
          </v-col>
          <v-col md="12" sm="12">
            <DataGridView
              column-resizing-mode="widget"
              ref="dataGridDetail2"
              :auto_load="false"
              select_mode="MultipleHideBox"
              :max_height="this.windowHeight + 345"
              :header="this.dataList.headerGridDetail2"
              sel_procedure="LG_SEL_9560020_D2"
              upd_procedure="LG_UPD_9560020_D2"
              :filter_paras="[this.modelVal.PKM]"
              :update_paras="[
                'PK',
                'CT',
                'CAV',
                'ANNUAL_VOULME',
                'GUARANTEED_SHOTS',
                'MOLD_JIG_PAGE_ETC',
                'DESCRIPTION',
                'SIGN',
                'TLG_ROUTING_ITEM_D_PK',
                'TLG_TOOL_PO_M_PK',
              ]"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <GetDataPRDialog
      ref="refGetDataPRDialog"
      @callBackData="callBackGetDataPRDialog"
    />
    <MoldItemDialog ref="refMoldItemDialog" @callBackData="callBackMoldItem" />
  </v-container>
</template>
<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    DatePicker: () => import("@/components/control/DatePicker"),
    GetDataPRDialog: () => import("@/components/dialog/GetDataPRDialog"),
    MoldItemDialog: () => import("@/components/dialog/MoldItemDialog"),
  },

  data: () => ({
    dataList: {
      typeDevelopmentList: [
        {
          CODEKEY: null,
          CODEDESC: "",
        },
        {
          CODEKEY: "Proto",
          CODEDESC: "1. Proto",
        },
        {
          CODEKEY: "Proto and Initial mass production",
          CODEDESC: "2. Proto and Initial mass production",
        },
        {
          CODEKEY: "Mass production development",
          CODEDESC: "3. Mass production development",
        },
        {
          CODEKEY: "Repetitive Mold",
          CODEDESC: "4. Repetitive Mold",
        },
      ],
      receivingDepartmentList: [
        {
          CODEKEY: null,
          CODEDESC: "",
        },
        {
          CODEKEY: "R&D 1",
          CODEDESC: "R&D 1",
        },
        {
          CODEKEY: "R&D 2",
          CODEDESC: "R&D 2",
        },
      ],

      headerGridMaster: [],
      headerGridDetail1: [],
      headerGridDetail2: [],
    },
    modelVal: {
      status: null,
      PKM: null,
      PKMoldM: null,
      PKPRM: null,
      PKRoutingItemD: null,
      PKCompany: null,

      dtFrom: null,
      dtTo: null,
      dtSlip: null,
      dtFOTFrom: null,
      dtFOTTo: null,
      dtPPAPFrom: null,
      dtPPAPTo: null,
      txtSlipNoSearch: null,
      txtMoldIDSearch: null,
      txtPRNo: null,
      txtSlipNo: null,
      txtMoldID: null,
      txtRFQNo: null,
      txtCustomer: null,
      txtDrawingNumber: null,
      txtREV: null,
      txtRAWMaterial: null,
      txtPartNo: null,
      txtReductionStatus: null,
      txtPPAPLevel: null,
      txtRelevantLaws: null,
      txtOther: null,
      lstReceDepart: null,
      lstTypeDevelopment: null,
    },
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  async created() {
    this.onSetHeader();
    this.modelVal.PKCompany = this.user.TCO_COMPANY_PK;
  },

  methods: {
    async onClick(obj) {
      switch (obj) {
        case "search_master":
          this.$refs.dataGridMaster.loadData();
          break;
        case "add":
          this.$refs.refGetDataPRDialog.dialogIsShow = true;
          break;
        case "save":
          var action = null;
          switch (this.modelVal.status) {
            case "ADD NEW":
              action = "i";
              break;
            default:
              action = "u";
              break;
          }

          const dso = {
            type: "process",
            updpro: "LG_UPD_9560020_M",
            para: [
              action,
              this.modelVal.PKM,
              this.modelVal.PKCompany,
              this.modelVal.PKMoldM,
              this.modelVal.PKPRM,
              this.modelVal.PKRoutingItemD,
              this.modelVal.txtSlipNo,
              this.modelVal.dtSlip,
              this.modelVal.txtRelevantLaws,
              this.modelVal.lstReceDepart,
              this.modelVal.txtRAWMaterial,
              this.modelVal.dtFOTFrom,
              this.modelVal.dtFOTTo,
              this.modelVal.dtPPAPFrom,
              this.modelVal.dtPPAPTo,
              this.modelVal.txtOther,
              this.modelVal.lstTypeDevelopment,
            ],
          };

          const data = await this._dsoCall(dso, "update", false);

          switch (action) {
            case "i":
              if (data) {
                this.modelVal.PKM = data[0]["PK"];
                this.modelVal.status = data[0]["STATUS"];
                for (
                  var i = 0;
                  i < this.$refs.dataGridDetail1.dataList.length;
                  i++
                ) {
                  this.$refs.dataGridDetail1.dataList[i][
                    "TLG_TOOL_PO_M_PK"
                  ] = this.modelVal.PKM;
                }
                for (
                  var i = 0;
                  i < this.$refs.dataGridDetail2.dataList.length;
                  i++
                ) {
                  this.$refs.dataGridDetail2.dataList[i][
                    "TLG_TOOL_PO_M_PK"
                  ] = this.modelVal.PKM;
                }
                this.$refs.dataGridDetail1.saveData();
                this.$refs.dataGridDetail2.saveData();
              }
              break;
            case "u":
              if (data) {
                this.modelVal.status = data[0]["STATUS"];
                this.$refs.dataGridDetail1.saveData();
                this.$refs.dataGridDetail2.saveData();
              }
              break;
          }
          break;
        case "delete":
          if (this.modelVal.PKM) {
            await this._dsoCall(
              {
                type: "process",
                updpro: "LG_DEL_9560020",
                para: [this.modelVal.PKM],
              },
              "update",
              false
            );
            this.clearGetDataPR();
            this.clearMoldItem();
            this.showNotification(
              "success",
              "Result",
              this.$t("deleted")
            );
            this.modelVal.status = null;
          }
          break;
        case "submit":
          if (this.modelVal.PKM) {
            const data = await this._dsoCall(
              {
                type: "process",
                updpro: "LG_PRO_9560020_SUBMIT",
                para: [this.modelVal.PKM],
              },
              "update",
              false
            );

            if (data[0]["RESULT"] == "true") {
              this.showNotification(
                "success",
                "Result",
                this.$t("submited")
              );
            } else {
              this.showNotification(
                "warning",
                "Result",
                this.$t("failure")
              );
            }
            this.modelVal.status = data[0]["STATUS"];
          }
          break;
          if (this.modelVal.PKM) {
            await this._dsoCall(
              {
                type: "process",
                updpro: "LG_DEL_9560020",
                para: [this.modelVal.PKM],
              },
              "update",
              false
            );
            this.clearGetDataPR();
            this.clearMoldItem();
            this.showNotification(
              "success",
              "Result",
              this.$t("deleted")
            );
            this.modelVal.status = null;
          }
          break;
        case "report":
          try {
            this.isProcessing = true;
            var res = await this.$axios.$get("/report/rpt9560020/report", {
              responseType: "blob",
              params: {
                para: [{ PK: this.modelVal.PKM }],
              },
            });
            if (res) {
              this._ExcelSaveAs(res, "rpt_9560020_" + this.user.USER_ID + ".xlsx");
            } else {
              this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            }
          } catch (e) {
            this.showNotification("danger", e.message, "", 4000);
          }
          this.isProcessing = false;
          break;
      }
    },

    async onCellClickMaster(e) {
      const data = await this._dsoCall(
        {
          type: "grid",
          selpro: "LG_SEL_9560020_M",
          para: [e.data["PK"]],
        },
        "select",
        false
      );
      if (data) {
        this.modelVal.status = data[0]["STATUS"];
        this.modelVal.PKM = data[0]["PK"];
        this.modelVal.PKPRM = data[0]["TLG_PO_PR_M_PK"];
        this.modelVal.PKRoutingItemD = data[0]["TLG_ROUTING_ITEM_D_PK"];
        this.modelVal.PKMoldM = data[0]["TLG_MA_MOLD_PK"];
        this.modelVal.txtSlipNo = data[0]["SLIP_NO"];
        this.modelVal.dtSlip = data[0]["SLIP_DATE"];
        this.modelVal.txtPRNo = data[0]["PR_NO"];
        this.modelVal.txtMoldID = data[0]["MOLD_ID"];
        this.modelVal.lstReceDepart = data[0]["RECEIVE_DEPART"];
        this.modelVal.txtRFQNo = data[0]["RFQ_NO"];
        this.modelVal.txtCustomer = data[0]["CUSTOMER"];
        this.modelVal.txtDrawingNumber = data[0]["DRAWING_NUMBER"];
        this.modelVal.txtREV = data[0]["REV"];
        this.modelVal.txtRAWMaterial = data[0]["RAWM_ATERIAL"];
        this.modelVal.dtFOTFrom = data[0]["FOT_FROM_DATE"];
        this.modelVal.dtFOTTo = data[0]["FOT_FROM_TO"];
        this.modelVal.dtPPAPFrom = data[0]["PPAP_FROM_DATE"];
        this.modelVal.dtPPAPTo = data[0]["PPAP_FROM_TO"];
        this.modelVal.txtPartNo = data[0]["ITEM_CODE_VIRTUAL"] + " * " + data[0]["ITEM_NAME_VIRTUAL"];
        this.modelVal.txtReductionStatus = data[0]["REDUCTION_STATUS"];
        this.modelVal.txtRelevantLaws = data[0]["RELEVANT_LAWS"];
        this.modelVal.txtPPAPLevel = data[0]["PPAP_LEVEL"];
        this.modelVal.txtOther = data[0]["OTHER_DES"];
        this.modelVal.lstTypeDevelopment = data[0]["TYPE_DEVELOPMENT"];
        this.$refs.dataGridDetail1.loadData();
        this.$refs.dataGridDetail2.loadData();
      }
    },

    onDblClick(pos) {
      switch (pos) {
        case "mold_id":
          if (this.modelVal.status != null) {
            this.$refs.refMoldItemDialog.dialogIsShow = true;
          }
          break;
      }
    },

    async callBackGetDataPRDialog(pk) {
      //  get data
      const dso = {
        type: "grid",
        selpro: "LG_SEL_GET_DATA_PR_DIALOG_D",
        para: [pk],
      };
      const data = await this._dsoCall(dso, "select", false);

      //  clear ui
      this.clearGetDataPR();
      this.clearMoldItem();

      //  set master
      this.modelVal.PKPRM = data[0]["TLG_PO_PR_M_PK"];

      this.modelVal.txtPRNo = data[0]["PR_NO"];
      this.modelVal.txtSlipNo = data[0]["PR_NO"];

      //  set detail
      for (var i = 0; i < data.length; i++) {
        this.$refs.dataGridDetail1.addRowStruct(
          {
            PR_DEPARTMENT: data[i]["PR_DEPARTMENT"],
            PR_DT: data[i]["REQ_DATE"],
            PR_NO: data[i]["PR_NO"],
            ITEM_CODE: data[i]["ITEM_CODE"],
            ITEM_NAME: data[i]["ITEM_NAME"],
            PR_QTY: data[i]["REQ_QTY"],
            DELIVERY_REQUEST: "Purchase",
            DESCRIPTION: data[i]["DESCRIPTION"],
            TLG_PO_PR_D_PK: data[i]["TLG_PO_PR_D_PK"],
            TLG_PO_PR_M_PK: data[i]["TLG_PO_PR_M_PK"],
            THR_EMPLOYEE_PK: data[i]["THR_EMPLOYEE_PK"],
            TLG_IT_ITEM_PK: data[i]["TLG_IT_ITEM_PK"],
          },
          0
        );
      }
      this.modelVal.status = "ADD NEW";
    },

    async callBackMoldItem(data) {
      await this._dsoCall(
        {
          type: "process",
          selpro: "LG_DEL_9560020_D2",
          para: [this.modelVal.PKM],
        },
        "select",
        false
      );

      //  get data
      const data_m = await this._dsoCall(
        {
          type: "grid",
          selpro: "LG_SEL_9560020_MOLD_M",
          para: [data.pk],
        },
        "select",
        false
      );

      //  clear ui
      this.clearMoldItem();

      //  set master
      this.modelVal.PKMoldM = data_m[0]["MOLD_PK"];

      this.modelVal.txtMoldID =
        data_m[0]["MOLD_CODE"] + " * " + data_m[0]["MOLD_NAME"];
      this.modelVal.txtRFQNo = data_m[0]["RFQ_NO"];
      this.modelVal.txtCustomer = data_m[0]["SALE_PARTNER_NAME"];
      this.modelVal.txtDrawingNumber = data_m[0]["RD_BLUE_PRINT_NO"];
      this.modelVal.txtREV = data_m[0]["RD_REV_CURRENT"];
      this.modelVal.txtReductionStatus = data_m[0]["REDUCTION_STATUS"];
      this.modelVal.txtPPAPLevel = data_m[0]["PPAP_LEVEL"];

      if (data_m[0]["PROD_ITEM_CODE"] != null) {
        //  get data
        const data_d = await this._dsoCall(
          {
            type: "grid",
            selpro: "LG_SEL_9560020_MOLD_D",
            para: [data_m[0]["PROD_ITEM_CODE"]],
          },
          "select",
          false
        );

        //  set detail
        this.modelVal.PKRoutingItemD =
          data_d[data_d.length - 1]["TLG_ROUTING_ITEM_D_PK"];
        this.modelVal.txtPartNo = data_d[data_d.length - 1]["ITEM_VIRTUAL"];

        console.log(data_d);

        for (var i = 0; i < data_d.length; i++) {
          this.$refs.dataGridDetail2.addRowStruct(
            {
              PROCESS_NAME: data_d[i]["PROCESS_NAME"],
              TLG_IT_ITEM_PK: data_d[i]["TLG_IT_ITEM_PK"],
              TLG_ROUTING_ITEM_D_PK: data_d[i]["TLG_ROUTING_ITEM_D_PK"],
              TLG_TOOL_PO_M_PK: this.modelVal.PKM,
            },
            0
          );
        }
      }
    },

    clearGetDataPR() {
      this.modelVal.PKM = null;
      this.modelVal.PKPRM = null;
      this.modelVal.txtSlipNo = null;
      this.modelVal.txtPRNo = null;
      this.modelVal.lstReceDepart = null;
      this.$refs.dataGridDetail1.Clear();
    },

    clearMoldItem() {
      this.modelVal.PKMoldM = null;
      this.modelVal.txtMoldID = null;
      this.modelVal.txtRFQNo = null;
      this.modelVal.txtCustomer = null;
      this.modelVal.txtDrawingNumber = null;
      this.modelVal.txtREV = null;
      this.modelVal.txtRAWMaterial = null;
      this.modelVal.txtPartNo = null;
      this.modelVal.txtReductionStatus = null;
      this.modelVal.txtPPAPLevel = null;
      this.modelVal.txtRelevantLaws = null;
      this.modelVal.txtOther = null;
      this.modelVal.lstTypeDevelopment = null;
      this.$refs.dataGridDetail2.Clear();
    },

    onSetHeader() {
      this.dataList.headerGridMaster = [
        {
          dataField: "SLIP_DATE",
          caption: this.$t("slip_dt"),
          dataType: "date",
          allowEditing: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "MOLD_ID",
          caption: this.$t("mold_id"),
          allowEditing: false,
        },
      ];

      this.dataList.headerGridDetail1 = [
        {
          dataField: "PR_DEPARTMENT",
          caption: this.$t("pr_department"),
          allowEditing: false,
        },
        {
          dataField: "PR_DT",
          caption: this.$t("pr_dt"),
          allowEditing: false,
          dataType: "date",
        },
        {
          dataField: "PR_NO",
          caption: this.$t("pr_number"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("part_number"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("part_name"),
          allowEditing: false,
        },
        {
          dataField: "SPECIFICATION",
          caption: this.$t("specification"),
          allowEditing: true,
        },
        {
          dataField: "PR_QTY",
          caption: this.$t("pr_quantity"),
          allowEditing: false,
        },
        {
          dataField: "ORDER_QTY",
          caption: this.$t("order_quantity"),
          allowEditing: true,
        },
        {
          dataField: "DELIVERY_REQUEST",
          caption: this.$t("the_date_of_delivery_request"),
          allowEditing: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          allowEditing: false,
        },
      ];

      this.dataList.headerGridDetail2 = [
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          allowEditing: false,
        },
        {
          dataField: "CT",
          caption: this.$t("ct"),
          allowEditing: true,
        },
        {
          dataField: "CAV",
          caption: this.$t("cav"),
          allowEditing: true,
        },
        {
          dataField: "ANNUAL_VOULME",
          caption: this.$t("annual_voulme"),
          allowEditing: true,
        },
        {
          dataField: "GUARANTEED_SHOTS",
          caption: this.$t("guaranteed_shots"),
          allowEditing: true,
        },
        {
          dataField: "MOLD_JIG_PAGE_ETC",
          caption: this.$t("the_list_of_mold_jig_gage_etc"),
          allowEditing: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          allowEditing: true,
        },
        {
          dataField: "SIGN",
          caption: this.$t("sign"),
          allowEditing: true,
        },
      ];
    },
  },
};
</script>
