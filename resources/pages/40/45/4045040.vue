<template>
  <div>
    <GwGridLayout dense flat align="center" colsPerRow="1" containerHeight="auto" containerClass="py-0" @callBackHeight="parentHeight = $event">
      <BaseTabs ref="tabs">
        <BaseTab :name="$t('date_view')" tabname="dateView" :eager="true">
          <GwGridLayout child dense flat align="center" colsPerRow="1" containerHeight="auto" containerClass="py-0 px-1" @callBackHeight="childrenHeight1 = $event">
            <BaseInput colspan="2" outlined readonly :label="$t('order_item')" v-model="orderItemDate.PO_NO" @dblClick="$refs.soItemDialog.dialogIsShow = true" />
            <BaseInput colspan="4" outlined readonly v-model="orderItemDateDisplay" @dblClick="$refs.soItemDialog.dialogIsShow = true" />

            <BaseSelect colspan="2" outlined :label="$t('work_shift')" :lstData="factoryList" item-text="TEXT" item-value="PK" :text_all="$t('all')" v-model="selectedFac" />
            <BaseSelect colspan="2" outlined :label="$t('line_group')" :lstData="lineGrpList" item-text="GROUP_NAME" item-value="PK" :text_all="$t('all')" v-model="selectedLineGrp" />
            <BaseSelect colspan="2" outlined :label="$t('line')" :lstData="lineList" item-text="LINE_NAME" item-value="PK" :text_all="$t('all')" v-model="selectedLine" />

            <BaseSelect colspan="3" outlined :label="$t('work_shift')" :lstData="workShiftList" item-text="NAME" item-value="CODE" v-model="selectedWS" />
            <GwFlexBox colspan="3" justify="space-between">
              <v-sheet width="45%">
                <BaseDatePicker outlined default :clearable="false" :label="$t('work_date_from')" v-model="wiDate.from" />
              </v-sheet>
              <div class="mx-2"></div>
              <v-sheet width="45%">
                <BaseDatePicker outlined default :clearable="false" :label="$t('work_date_to')" v-model="wiDate.to" />
              </v-sheet>
            </GwFlexBox>
            <BaseSelect colspan="3" outlined :label="$t('merge_by')" :lstData="mergeByList" item-text="text" item-value="value" v-model="selectedMergeBy" />
            <GwFlexBox colspan="3">
              <BaseButton :btn_text="$t('search')" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
            </GwFlexBox>            
            
            <DataGridView 
              colspan="12" 
              ref="dataGridDate1"
              :header="headers1" 
              :headertype="1" 
              :max_height="gridHeight" 
              sel_procedure="LG_SEL_4045040_DATE_VIEW"
              :filter_paras="[orderItemDate.TLG_SA_SALEORDER_D_PK, orderItemDate.ITEM_PK, selectedLine, selectedWS, wiDate.from, wiDate.to, selectedMergeBy, selectedFac ]"
              :class="activeHeaders === '01' ? 'd-block' : 'd-none'"
            />

            <DataGridView 
              colspan="12" 
              ref="dataGridDate2"
              :header="headers2" 
              :headertype="1" 
              :max_height="gridHeight" 
              sel_procedure="LG_SEL_4045040_DATE_VIEW"
              :filter_paras="[orderItemDate.TLG_SA_SALEORDER_D_PK, orderItemDate.ITEM_PK, selectedLine, selectedWS, wiDate.from, wiDate.to, selectedMergeBy, selectedFac ]"
              :class="activeHeaders === '02' ? 'd-block' : 'd-none'"
            />
          </GwGridLayout>
        </BaseTab>
        <BaseTab :name="$t('period_view')" tabname="periodView" :eager="true">
          <GwGridLayout child dense flat align="center" colsPerRow="1" containerHeight="auto" containerClass="py-0 px-1" @callBackHeight="childrenHeight1 = $event">
            <BaseInput colspan="2" outlined readonly :label="$t('order_item')" v-model="orderItemPeriod.PO_NO" @dblClick="$refs.soItemDialog.dialogIsShow = true" />
            <BaseInput colspan="4" outlined readonly v-model="orderItemPeriodDisplay" @dblClick="$refs.soItemDialog.dialogIsShow = true" />

            <BaseInput colspan="3" outlined number readonly :label="$t('order_qty')" v-model="orderItemPeriod.ORD_QTY" />
            <BaseSelect colspan="3" outlined :label="$t('bom_version')" :lstData="bomVerList" item-text="VALUE" item-value="TEXT" v-model="selectedBOM" />

            <BaseDatePicker colspan="2" outlined readonly :clearable="false" :label="$t('order_date')" v-model="orderItemPeriod.ORDER_DT" />
            <BaseDatePicker colspan="2" outlined readonly :clearable="false" :label="$t('order_etd')" v-model="orderItemPeriod.ITEM_ETD" />
            <BaseDatePicker colspan="2" outlined readonly :clearable="false" :label="$t('order_eta')" v-model="orderItemPeriod.ITEM_ETA" />

            <GwFlexBox colspan="3" justify="space-between">
              <v-sheet width="45%">
                <BaseDatePicker outlined readonly null :clearable="false" :label="$t('period_from')" v-model="period.FROM_DT" />
              </v-sheet>
              <div class="mx-2"></div>
              <v-sheet width="45%">
                <BaseDatePicker outlined readonly null :clearable="false" :label="$t('period_to')" v-model="period.TO_DT" />
              </v-sheet>              
            </GwFlexBox>
            <GwFlexBox colspan="3" justify="end">
              <BaseButton :btn_text="$t('search')" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
            </GwFlexBox>

            <DataGridView 
              colspan="12" 
              ref="dataGridPeriod"
              :header="headersPeriod" 
              :headertype="1" 
              :max_height="gridHeight" 
              sel_procedure="LG_SEL_4045040_PERIOD"
              :filter_paras="[orderItemPeriod.TLG_SA_SALEORDER_D_PK, orderItemPeriod.ITEM_PK, selectedBOM]"
            />
          </GwGridLayout>
        </BaseTab>
        <BaseTab :name="$t('work_process_view')" tabname="workProcessView" :eager="true">
          <GwGridLayout child dense flat align="center" colsPerRow="1" containerHeight="auto" containerClass="py-0 px-1" @callBackHeight="childrenHeight1 = $event">
            <BaseInput colspan="2" outlined readonly :label="$t('order_item')" v-model="orderItemWP.PO_NO" @dblClick="$refs.soItemDialog.dialogIsShow = true" />
            <BaseInput colspan="4" outlined readonly v-model="orderItemWPDisplay" @dblClick="$refs.soItemDialog.dialogIsShow = true" />
            <GwFlexBox colspan="6" justify="space-between">
              <v-sheet width="45%">
                <BaseDatePicker outlined null :clearable="false" :label="$t('wi_from')" v-model="wiDate.FROM_DT" />
              </v-sheet>
              <div class="mx-2"></div>
              <v-sheet width="45%">
                <BaseDatePicker outlined null :clearable="false" :label="$t('w_to')" v-model="wiDate.TO_DT" />
              </v-sheet>              
            </GwFlexBox>
            <BaseInput colspan="2" outlined number readonly :label="$t('order_qty')" v-model="orderItemWP.ORD_QTY" />
            <BaseDatePicker colspan="2" outlined readonly :clearable="false" :label="$t('order_date')" v-model="orderItemWP.ORDER_DT" />
            <BaseDatePicker colspan="2" outlined readonly :clearable="false" :label="$t('order_etd')" v-model="orderItemWP.ITEM_ETD" />
            <BaseDatePicker colspan="2" outlined readonly :clearable="false" :label="$t('order_eta')" v-model="orderItemWP.ITEM_ETA" />
            <BaseSelect colspan="2" outlined :label="$t('ver')" :lstData="bomVerListWP" item-text="VALUE" item-value="TEXT" v-model="selectedBOMWP" />
            <GwFlexBox colspan="2" justify="end">
              <BaseButton :btn_text="$t('search')" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
            </GwFlexBox>

            <DataGridView 
              colspan="12" 
              ref="dataGridWP"
              :editable="false"
              :header="headersWP" 
              :headertype="1" 
              :max_height="gridHeight" 
              sel_procedure="LG_SEL_4045040_WP"
              :filter_paras="[orderItemWP.ITEM_PK, orderItemWP.TLG_SA_SALEORDER_D_PK, selectedBOMWP, wiDate.FROM_DT, wiDate.TO_DT]"
            />
          </GwGridLayout>
        </BaseTab>
      </BaseTabs>
    </GwGridLayout>
    <so-item-dialog ref="soItemDialog" @onReturnData="callBackSoItem" />
  </div>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    SoItemDialog: () => import("@/components/dialog/SoItemDialog")
  },

  data:()=>({
    parentHeight: 0,
    childrenHeight1: 0,
    childrenHeight2: 0,
    childrenHeight3: 0,
    orderItemDate: {
      ITEM_PK: "",
      TLG_SA_SALEORDER_D_PK: "",
      PO_NO: "",
      ITEM_CODE: "",
      ITEM_NAME: "",
      ORD_QTY: "",
      ORDER_DT: "",
      ITEM_ETA: "",
      ITEM_ETD: ""
    },
    orderItemPeriod: {
      ITEM_PK: "",
      TLG_SA_SALEORDER_D_PK: "",
      PO_NO: "",
      ITEM_CODE: "",
      ITEM_NAME: "",
      ORD_QTY: "",
      ORDER_DT: "",
      ITEM_ETA: "",
      ITEM_ETD: ""
    },
    orderItemWP: {
      ITEM_PK: "",
      TLG_SA_SALEORDER_D_PK: "",
      PO_NO: "",
      ITEM_CODE: "",
      ITEM_NAME: "",
      ORD_QTY: "",
      ORDER_DT: "",
      ITEM_ETA: "",
      ITEM_ETD: ""
    },
    factoryList: [],
    selectedFac: "",
    lineGrpList: [],
    selectedLineGrp: "",
    lineList: [],
    selectedLine: "",
    workShiftList: [],
    selectedWS: "",
    wiDate: {
      from: "",
      to: ""
    },
    mergeByList: [
      { value: "01", text: "W/S > Item" },
      { value: "02", text: "Item > W/S" }
    ],
    selectedMergeBy: "02",
    headers1: [],
    headers2: [],
    activeHeaders: "02",
    headersPeriod: [],
    headersWP: [],
    headersWPOri: [],
    tabIndex: 0,
    bomVerList: [],
    selectedBOM: "",
    bomVerListWP: [],
    selectedBOMWP: "",
    period: {
      FROM_DT: "",
      TO_DT: ""
    },
    wiWP: {
      FROM_DT: "",
      TO_DT: ""
    }
  }),

  async created() {
    const commoncode = await this._getCommonCode2(["LGPC0020"]);
    this.workShiftList = [...commoncode[0]];
    this.factoryList = await this._getAllFactory();
    this.lineGrpList = await this._getDataList("LG_SEL_4045040_LINE_GROUP")
    this.initHeaders();
  },

  async mounted() {},

  computed: {
    orderItemDateDisplay() {
      if(this.orderItemDate.ITEM_CODE || this.orderItemDate.ITEM_NAME) {
        return `${this.orderItemDate.ITEM_CODE} - ${this.orderItemDate.ITEM_NAME}`;
      }
      return "";      
    },
    orderItemPeriodDisplay() {
      if(this.orderItemPeriod.ITEM_CODE || this.orderItemPeriod.ITEM_NAME) {
        return `${this.orderItemPeriod.ITEM_CODE} - ${this.orderItemPeriod.ITEM_NAME}`;
      }
      return "";      
    },
    orderItemWPDisplay() {
      if(this.orderItemWP.ITEM_CODE || this.orderItemWP.ITEM_NAME) {
        return `${this.orderItemWP.ITEM_CODE} - ${this.orderItemWP.ITEM_NAME}`;
      }
      return "";      
    },
    gridHeight() {
      return this._calculateHeight(this.childrenHeight1, 80);
    }
  },

  watch: {
    async selectedLineGrp(val) {
      if(val) {
        this.lineList = await this._getDataList("LG_SEL_4045040_LINE", [val])
        this.selectedLine = this.lineList[0].PK;
      } else {
        this.lineList = [];
        this.selectedLine = "";
      }
    }
  },

  methods: {
    initHeaders() {
      this.headers1 = [
        {
          dataField: "WORK_DT", 
          caption: this.$t("work_date"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date",
          allowMerge: true
        },
        {
          dataField: "LINE_NAME", 
          caption: this.$t("line"),          
          allowEditing: false,
          alignment: "center",
          allowMerge: true
        },
        {
          dataField: "WORK_SHIFT", 
          caption: this.$t("work_shift"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "TOTAL_QTY", 
          caption: this.$t("total_qty"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "ITEM_CODE", 
          caption: this.$t("item_code"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "ITEM_NAME", 
          caption: this.$t("item_name"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "WI_NO", 
          caption: this.$t("wi_no"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "PO_NO", 
          caption: this.$t("so_no"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "WI_QTY", 
          caption: this.$t("wi_qty"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "MANUAL", 
          caption: this.$t("manual"),          
          allowEditing: false,
          alignment: "center",
          dataType: "checkbox"  
        },
        {
          dataField: "TARGET", 
          caption: this.$t("target"),          
          allowEditing: false,
          alignment: "center",
          dataType: "checkbox"
        },
        {
          dataField: "FROM_DT", 
          caption: this.$t("wi_from"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date"     
        },
        {
          dataField: "TO_DT", 
          caption: this.$t("wi_to"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date"
        },
        {
          dataField: "CONFIRM_YN", 
          caption: this.$t("issue_yn"),          
          allowEditing: false,
          alignment: "center"          
        }
      ];
      this.headers2 = [
        {
          dataField: "WORK_DT", 
          caption: this.$t("work_date"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date",
          allowMerge: true
        },
        {
          dataField: "ITEM_CODE", 
          caption: this.$t("item_code"),          
          allowEditing: false,
          alignment: "center",
          allowMerge: true
        },
        {
          dataField: "ITEM_NAME", 
          caption: this.$t("item_name"),          
          allowEditing: false,
          alignment: "center",
          allowMerge: true
        },
        {
          dataField: "WI_NO", 
          caption: this.$t("wi_no"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "PO_NO", 
          caption: this.$t("so_no"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "LINE_NAME", 
          caption: this.$t("line"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "TOTAL_QTY", 
          caption: this.$t("total_qty"),          
          allowEditing: false,
          alignment: "center"          
        },        
        {
          dataField: "WORK_SHIFT", 
          caption: this.$t("work_shift"),          
          allowEditing: false,
          alignment: "center"          
        },        
        {
          dataField: "WI_QTY", 
          caption: this.$t("wi_qty"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          dataField: "MANUAL", 
          caption: this.$t("manual"),          
          allowEditing: false,
          alignment: "center",
          dataType: "checkbox"       
        },
        {
          dataField: "TARGET", 
          caption: this.$t("target"),          
          allowEditing: false,
          alignment: "center",
          dataType: "checkbox"
        },
        {
          dataField: "FROM_DT", 
          caption: this.$t("wi_from"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date"     
        },
        {
          dataField: "TO_DT", 
          caption: this.$t("wi_to"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date"
        },
        {
          dataField: "CONFIRM_YN", 
          caption: this.$t("issue_yn"),          
          allowEditing: false,
          alignment: "center"          
        }
      ];
      this.headersPeriod = [
        {
          dataField: "", 
          caption: this.$t("ec"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "P_LEVEL", 
          caption: this.$t("level"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "PARENT_ITEM_CODE", 
          caption: this.$t("parent_item_code"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "PARENT_ITEM_NAME", 
          caption: this.$t("parent_item_name"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "WP_NAME", 
          caption: this.$t("work_process"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "ITEM_CODE", 
          caption: this.$t("item_code"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "ITEM_NAME", 
          caption: this.$t("item_name"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "LINE_NM", 
          caption: this.$t("line"),          
          allowEditing: false,
          alignment: "center"
        }
      ];
      this.headersWP = [
        {
          dataField: "WORK_DT", 
          caption: this.$t("work_dt"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date",
          allowMerge: true
        },
        {
          dataField: "P_ITEM_CODE", 
          caption: this.$t("parent_item_code"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "P_ITEM_NAME", 
          caption: this.$t("parent_item_name"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "ITEM_CODE", 
          caption: this.$t("item_name"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "ITEM_NAME", 
          caption: this.$t("item_name"),          
          allowEditing: false,
          alignment: "center"
        },
        {
          dataField: "IS_LEAF", 
          caption: this.$t("item_is_material"),          
          allowEditing: false,
          alignment: "center",
          dataType: "checkbox"
        }
      ];
      this.headersWPOri = [...this.headersWP]
    },

    renderHeaders(maxLevel, oldHeaders) {
      try {
        if (maxLevel <= 20) {
          let newHeaders = [];
          for (let i = maxLevel - 1; i > 0; i--) {
            newHeaders.push(
              {
                dataField: `WP_L${i}`,
                caption: `WP ${i}`,
                allowEditing: false,
                alignment: "center"
              },
              {
                dataField: `WI_QTY_L${i}`,
                caption: `WP Qty ${i}`,
                allowEditing: false,
                alignment: "center"
              }
            );
          }          
          if(newHeaders.length) {
            const newHeadersWP = [...oldHeaders.splice(0, oldHeaders.length-1), ...newHeaders, ...oldHeaders.splice(-1,1)];
            return newHeadersWP;
          }
        }
      } catch (error) {
        console.log("renderHeaders-catch exception:", error.message);
      }
    },

    async callBackSoItem(data) {
      this.tabIndex = this.$refs.tabs.getActiveTabIndex();
      if(data) {
        if(this.tabIndex === 0) {
          this.orderItemDate = {...data};
          this.wiDate = { 
            from: "20231001", // new Date().toISOString().substring(0, 10).replaceAll("-", ""), 
            to: "20231031" // new Date().toISOString().substring(0, 10).replaceAll("-", "") 
          };
        } else if(this.tabIndex === 1) {
          this.orderItemPeriod = {
            ...data,
            ITEM_ETA: this._dateStringFromFormat(data.ITEM_ETA, "YYYYMMDD"),
            ITEM_ETD: this._dateStringFromFormat(data.ITEM_ETD, "YYYYMMDD"),
            ORDER_DT: this._dateStringFromFormat(data.ORDER_DT, "YYYYMMDD")
          };
          // console.log("orderItemPeriod:", this.orderItemPeriod);
          this.bomVerList = await this._getDataList("LG_SEL_4045040_BOM", [this.orderItemPeriod.TLG_SA_SALEORDER_D_PK, this.orderItemPeriod.ITEM_PK]);
          this.selectedBOM = this.bomVerList.length ? this.bomVerList[0].VALUE : "";
          const period = await this._getDataList("LG_SEL_4045040_PERIOD_DT", [this.orderItemPeriod.TLG_SA_SALEORDER_D_PK, this.orderItemPeriod.ITEM_PK])
          if(period && period.length) {
            this.period = {...period[0]};
          }
        } else {
          this.orderItemWP = {
            ...data,
            ITEM_ETA: this._dateStringFromFormat(data.ITEM_ETA, "YYYYMMDD"),
            ITEM_ETD: this._dateStringFromFormat(data.ITEM_ETD, "YYYYMMDD"),
            ORDER_DT: this._dateStringFromFormat(data.ORDER_DT, "YYYYMMDD")
          };
          // console.log("orderItemWP:", this.orderItemWP);
          this.bomVerListWP = await this._getDataList("LG_SEL_4045040_BOM", [this.orderItemWP.TLG_SA_SALEORDER_D_PK, this.orderItemWP.ITEM_PK]);
          const wi = await this._getDataList("LG_SEL_4045040_PERIOD_DT", [this.orderItemWP.TLG_SA_SALEORDER_D_PK, this.orderItemWP.ITEM_PK])
          if(wi && wi.length) {
            this.wiWP = {...wi[0]};
          }
        }
      }
    },

    async onSearch() {
      try {
        this.tabIndex = this.$refs.tabs.getActiveTabIndex();
        if(this.tabIndex === 0) {
          if(!this.orderItemDate.ITEM_PK) {
            this.showNotification("danger", this.$t("please_select_so_item"), "");
            return false;
          }
          this.activeHeaders = this.selectedMergeBy;
          if(this.activeHeaders === "01") {
            this.$refs.dataGridDate1.loadData();
            this.$refs.dataGridDate1.refresh();
          } else {
            this.$refs.dataGridDate2.loadData();
            this.$refs.dataGridDate2.refresh();
          }
        } else if(this.tabIndex === 1) {
          if(!this.orderItemPeriod.ITEM_PK) {
            this.showNotification("danger", this.$t("please_select_so_item"), "");
            return false;
          }
          if(!this.period.FROM_DT || !this.period.TO_DT) {
            this.showNotification("danger", this.$t("wi_have_not_period"), "");
            return false;
          }
          this.$refs.dataGridPeriod.loadData();
        } else {
          if(!this.orderItemWP.ITEM_PK) {
            this.showNotification("danger", this.$t("please_select_so_item"), "");
            return false;
          }
          const res = await this._getDataList("LG_SEL_4045040_MAX_LEVEL", [this.orderItemWP.ITEM_PK, this.orderItemWP.TLG_SA_SALEORDER_D_PK, this.selectedBOMWP])
          if(res && res.length) {
            this.headersWP = this.renderHeaders(res[0].MAX_LEVEL, [...this.headersWPOri]);            
            await this.$nextTick();
            this.$refs.dataGridWP.loadData();
          }
        }
      } catch (error) {
        console.log("onSearch-catch exception:", error.message);
      }
    }
  }
}
</script>