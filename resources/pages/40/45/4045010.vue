<template>
  <div>
    <GwGridLayout dense align="center" colsPerRow="1" containerHeight="auto" @callBackHeight="parentHeight = $event">
      <v-chip colspan="12" dark label small :color="currentTheme">{{ $t("order") }}</v-chip>
      <BaseInput colspan="2" outlined readonly :label="$t('order_item')" v-model="orderItem.PO_NO" @dblClick="$refs.soItemDialog.dialogIsShow = true" />
      <BaseInput colspan="4" outlined readonly v-model="orderItemDisplay" @dblClick="$refs.soItemDialog.dialogIsShow = true" />
      <BaseInput colspan="2" outlined readonly mandatory :label="$t('order_qty')" v-model="orderItem.ORD_QTY" />
      <BaseDatePicker colspan="2" outlined readonly :label="$t('order_date')" v-model="orderItem.ORDER_DT" />
      <BaseDatePicker colspan="2" outlined readonly :label="$t('etd')" v-model="orderItem.ITEM_ETD" />

      <v-chip colspan="12" dark label small :color="currentTheme">{{ $t("generate_optional") }}</v-chip>
      <GwFlexBox colspan="6">
        <v-sheet width="45%">
          <BaseDatePicker outlined default :clearable="false" :label="$t('from_date')" v-model="fromDate" />
        </v-sheet>
        <div class="mx-2"></div>
        <v-sheet width="45%">
          <BaseDatePicker outlined null :clearable="false" :label="$t('end_date')" v-model="endDate" />
        </v-sheet>
      </GwFlexBox>
      <BaseInput colspan="2" outlined number :label="$t('qty_day')" v-model="qtyDay" />
      <BaseSelect colspan="2" outlined :label="$t('work_shift')" :lstData="workShiftList" item-text="NAME" item-value="CODE" v-model="selectedWS" />
      <BaseSelect colspan="2" outlined :label="$t('revision')" :lstData="revisionList" item-text="text" item-value="value" v-model="selectedRevision" />
      <GwFlexBox colspan="6">
        <v-sheet width="45%" color="d-flex">
          <BaseButton :btn_text="$t('set_line_for_routing')" @onclick="setLineRouting" />
        </v-sheet>
        <div class="mx-2"></div>
        <v-sheet width="45%">
          <BaseInput outlined readonly :label="$t('routing_id')" v-model="routingID" />
        </v-sheet>
      </GwFlexBox>      
      <BaseSelect colspan="3" outlined :label="$t('operate_type')" :lstData="operateTypeList" item-text="NAME" item-value="CODE" v-model="selectedOperateType" />
      <GwFlexBox colspan="3">
        <BaseButton :btn_text="$t('generate')" icon_type="process" :disabled="isProcessing" @onclick="onGenerate" />
        <BaseButton :btn_text="$t('delete')" icon_type="delete" :disabled="isProcessing" @onclick="onDelete" />
      </GwFlexBox>

      <BaseInput colspan="3" outlined readonly :label="$t('wi_qty_planned')" v-model="wiQtyPlan" />
      <GwFlexBox colspan="6">
        <v-sheet width="48%" class="d-flex align-center">
          <div class="mr-2">{{$t("wi_date_min")}}:</div>
          <div class="red--text">{{ wiDateFormatted.min }}</div>
        </v-sheet>
        <div class="mx-2"></div>
        <v-sheet width="48%" class="d-flex align-center">
          <div class="mr-2">{{$t("wi_date_max")}}:</div>
          <div class="red--text">{{ wiDateFormatted.max }}</div>  
        </v-sheet>
      </GwFlexBox>
      <GwFlexBox colspan="3">
        <BaseButton btn_type="default" :btn_text="$t('search')" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
        <BaseButton btn_type="default" :btn_text="$t('update')" icon_type="save" :disabled="isProcessing" @onclick="onUpdate" />
      </GwFlexBox>
      <BaseGridView 
        colspan="12" 
        ref="dataGrid" 
        :autoresize="true" 
        :header="headers" 
        :headertype="1" 
        :height="gridHeight" 
        sel_procedure="LG_SEL_4045010"
        :filter_paras="[orderItem.ITEM_PK, orderItem.TLG_SA_SALEORDER_D_PK]"
      />

    </GwGridLayout>
    <so-item-dialog ref="soItemDialog" @onReturnData="callBackSoItem" />
    <routing-mapping-dialog ref="routingMappingDialog" :orderItem="orderItem" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onConfirm"></confirm-dialog>
  </div>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    SoItemDialog: () => import("@/components/dialog/SoItemDialog"),
    RoutingMappingDialog: () => import("@/components/dialog/RoutingMappingDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog")
  },

  data:()=>({
    parentHeight: 0,
    orderItem: {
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

    fromDate: "",
    endDate: "",
    qtyDay: 0,
    workShiftList: [],
    selectedWS: "",
    revisionList: [],
    selectedRevision: "",

    routingID: "",
    operateTypeList: [],
    selectedOperateType: "",

    wiQtyPlan: "",
    wiDate: {
      min: "",
      max: ""
    },
    headers: [],
    action: ""
  }),

  async created() {
    const commoncode = await this._getCommonCode2(["LGPC0345", "LGPC0020"]);
    this.operateTypeList = [...commoncode[0]]
    this.workShiftList = [...commoncode[1]];
    this.initHeaders();
  },

  async mounted() {},

  computed: {    
    orderItemDisplay() {
      if(this.orderItem.ITEM_CODE || this.orderItem.ITEM_NAME) {
        return `${this.orderItem.ITEM_CODE} - ${this.orderItem.ITEM_NAME}`;
      }
      return "";      
    },
    wiDateFormatted() {
      return {
        min: this.wiDate.min ? this._dateStringFromFormat(this.wiDate.min) : "",
        max: this.wiDate.max ? this._dateStringFromFormat(this.wiDate.max) : ""
      }
    },
    gridHeight() {
      return this._calculateHeight(this.parentHeight, 65);
    }
  },

  watch: {},

  methods: {
    initHeaders() {
      this.headers = [
        {
          field: "ROWNUM", 
          title: this.$t("no"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "DAY_TYPE", 
          title: this.$t("day_type"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "WORK_DT", 
          title: this.$t("wi_date"),          
          allowEditing: false,
          alignment: "center",
          dataType: "date"
        },
        {
          field: "WP_NAME", 
          title: this.$t("work_process"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "LINE_NAME", 
          title: this.$t("line_name"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "WORK_SHIFT_NM", 
          title: this.$t("work_shift"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "WI_QTY", 
          title: this.$t("wi_qty"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "TOTAL_WI_QTY", 
          title: this.$t("total_wi_qty"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "WI_NO", 
          title: this.$t("wi_no"),          
          allowEditing: false,
          alignment: "center"          
        },
        {
          field: "REVISION_NO", 
          title: this.$t("revision_no"),          
          allowEditing: false,
          alignment: "center"
        }
      ]
    },

    async callBackSoItem(data) {
      if(data) {
        // console.log("callBackSoItem:", data);
        this.orderItem = {
          ...data,
          ITEM_ETA: this._dateStringFromFormat(data.ITEM_ETA, "YYYYMMDD"),
          ITEM_ETD: this._dateStringFromFormat(data.ITEM_ETD, "YYYYMMDD"),
          // MAX_WI_DT: this._dateStringFromFormat(data.MAX_WI_DT, "YYYYMMDD"),
          // MIN_WI_DT: this._dateStringFromFormat(data.MIN_WI_DT, "YYYYMMDD"),
          ORDER_DT: this._dateStringFromFormat(data.ORDER_DT, "YYYYMMDD")
        };
        this.fromDate = this.orderItem.ORDER_DT;
        console.log("orderItem:", this.orderItem);
        this.onSearch();
        this.onProcess();
      }
    },

    onValidate() {
      try {
        if(this.qtyDay > this.orderItem.ORD_QTY) {          
          this.showNotification("danger", this.$t("wi_qty_must_be_smaller_than_order_qty"), "");          
          return false;
        }
        if(!this.orderItem.ITEM_PK) {
          this.showNotification("danger", this.$t("please_select_so_item"), "");
          return false;
        }
        if(this.endDate !== "") {
          if(Number(this.fromDate) > Number(this.endDate)) {
            this.showNotification("danger", this.$t("start_date_must_be_smaller_than_end_date"), "");
            return false;
          }
        }
        return true;  
      } catch (error) {
        console.log("onValidate-catch exception:", error.message)
      }
    },

    onSearch() {
      try {
        if(!this.orderItem.ITEM_PK) {
          this.showNotification("danger", this.$t("please_select_so_item"), "");
          return false;
        }
        this.$refs.dataGrid.loadData();
      } catch (error) {
        console.log("onSearch-catch exception:", error.message);
      }
    },

    async onProcess() {
      try {
        const dso = {
          type: "process",
          updpro: "LG_PRO_4045010",
          para: [this.orderItem.TLG_SA_SALEORDER_D_PK, this.orderItem.ITEM_PK]
        };
        const result = await this._dsoCall(dso, "process", false);
        if(result && result.length) {
          this.routingID = result[0].ROUTING_ID;
          this.wiQtyPlan = result[0].WI_QTY;
          this.wiDate.min = result[0].MIN_WI_QTY;
          this.wiDate.max = result[0].MAX_WI_QTY;
          const revision = result[0].REVISION_LIST ? result[0].REVISION_LIST.substring(1, result[0].REVISION_LIST.length).split("|") : [];
          this.revisionList = [];
          if(revision.length) {
            this.revisionList.push({ value: revision[0], text: revision[1] });
            this.selectedRevision = this.revisionList[0].value;
          }
        }
      } catch (error) {
        console.log("onProcess-catch exception:", error.message);
      }
    },

    onUpdate() {
      try {
        this.action = "UPDATE";
        this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_update"));
      } catch (error) {
        console.log("onUpdate-catch exception:", error.message);
      }
    },

    onGenerate() {
      try {
        const validate = this.onValidate();
        if(!validate) return;
        this.action = "GENERATE";
        this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_generate_for_wi"));
        return;
      } catch (error) {
        console.log("onGenerate-catch exception:", error.message);
      }
    },

    async onConfirm() {
      try {
        if(this.action === "UPDATE") {
          this.onSearch();
        } else {
          const dso = {
            type: "process",
            updpro: "LG_PRO_4045010_2",
            para: [this.orderItem.ITEM_PK, this.orderItem.ORD_QTY, this.fromDate, this.endDate, this.qtyDay, this.selectedOperateType, this.orderItem.TLG_SA_SALEORDER_D_PK, this.selectedWS, this.selectedRevision, this.action]
          };
          const result = await this._dsoCall(dso, "process", false);
          if(result && result.length) {
            this.showNotification("success", this.action === "GENERATE" ? this.$t("generate_successfull") : this.$t("delete_successfull"), "")
            this.onSearch();
            this.onProcess();
          }
        }
      } catch (error) {
        console.log("onConfirm-catch exception:", error.message);
      }
    },

    onDelete() {
      try {
        const validate = this.onValidate();
        if(!validate) return;
        this.action = "DELETE";
        this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_delete_for_wi"));
        return;
      } catch (error) {
        console.log("onGenerate-catch exception:", error.message);
      }
    },

    async setLineRouting() {
      try {
        if(!this.orderItem.PO_NO) {
          this.showNotification("danger", this.$t("please_select_order_item"), "");
          return false;
        }
        this.$refs.routingMappingDialog.dialogIsShow = true;
      } catch (error) {
        console.log("setLineRouting-catch exception:", error.message)
      }
    }
  }
}
</script>