<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense align="center" justify="space-between">
        <v-col lg="4" cols="12">
          <BaseSelect :label="$t('factory')" :lstData="factoryList" v-model="selectedFactory" item-value="CODE" item-text="NAME" />
        </v-col>
        <v-col lg="4" cols="12">
          <BaseSelect :label="$t('company')" :lstData="companyList" v-model="selectedCompany" item-value="PK" item-text="TEXT" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseInput readonly :label="$t('department')" v-model="displayDept" />
        </v-col>
        <v-col lg="1" cols="12">
          <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
        </v-col>
        <v-col lg="2" cols="12">
          <div class="d-flex align-center justify-space-between">
            <BaseDatePicker :label="$t('order_date_from')" v-model="orderDateFrom" />
            <div class="mx-2"></div>
            <BaseDatePicker :label="$t('order_date_to')" v-model="orderDateTo" />
          </div>
        </v-col>
        <v-col lg="2" cols="12">
          <div class="d-flex align-center justify-space-between">
            <BaseDatePicker :label="$t('release_date_from')" v-model="releaseDateFrom" />
            <div class="mx-2"></div>
            <BaseDatePicker :label="$t('release_date_to')" v-model="releaseDateTo" />
          </div>
        </v-col>
        <v-col lg="4" cols="12">
          <BaseInput :label="$t('bill_to')" v-model="billToDisplay" @dblClick="$refs.partnerDialog.dialogIsShow = true" />
        </v-col>
        <v-col lg="4" cols="12">
          <BaseInput :label="$t('item')" v-model="itemInput" />
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="Single" 
            ref="gridOne" 
            :max_height="limitHeight" 
            sel_procedure="SP_SEL_SH20030_1_NOCACHE" 
            :filter_paras="[
              selectedFactory, orderDateFrom, orderDateTo, releaseDateFrom, releaseDateTo, billToPK, itemInput, deptID, 1
            ]" 
            :header="headersOne" 
            @cellClick="handleOnRowClick"
          />
        </v-col>
        <v-col cols="12">
          <div class="d-flex align-center justify-end">
            <BaseButton btn_type="icon" icon_type="add_sub" :btn_text="$t('add')" @onclick="onAction('add')" />
            <BaseButton btn_type="icon" icon_type="remove" :btn_text="$t('delete')" @onclick="onAction('delete')" />
            <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onAction('undelete')" />
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onAction('save')" />
          </div>
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="Single" 
            ref="gridTwo" 
            :max_height="limitHeight2" 
            sel_procedure="SP_SEL_SH20030_2_NOCACHE" 
            upd_procedure="SP_UPD_SH20030_3"
            :filter_paras="[ selectedSaleOrder.PK ]" 
            :update_paras="[ 'TSA_SOTAKEOUTD_INST_PK', 'TSA_SALEORDERD_PK', 'RQST_NO', 'TCO_ITEM_PK', 'DELI_DATE', 'ITEM_CODE', 'DELI_QTY', 'DECLARATION_NO', 'DECLARATION_DT' ]"
            :header="headersTwo"
          />
        </v-col>
      </v-row>
    </v-container>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },

  data:() => ({
    factoryList: [],
    selectedFactory: '',
    companyList: [],
    selectedCompany: '',
    deptID: '10400000',
    deptName: 'TRADE',
    orderDateFrom: '',
    orderDateTo: '',
    releaseDateFrom: '',
    releaseDateTo: '',
    billToPK: '',
    billToDisplay: '',
    itemInput: '',
    selectedSaleOrder: '',
    isEditable: false,
  }),

  async created() {
    this.companyList = await this._getCompanyByUser(this.user.PK);
    const dso = {
      type:'list',
      selpro:'lg_sel_tco_busplace_factory',
      para: ['','F1,F2'],   //type array[]
    }
    const result = await this._dsoCall(dso, 'select')
    this.factoryList = result ? [...result] : []
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    displayDept: {
      get() {
        return `${this.deptID} - ${this.deptName}`
      },
      set(newValue) {
        var value = newValue.split(' - ')
        this.deptID = value[0]
        this.deptName = value[value.length - 1]
      }
    },
    headersOne() {
      return [
        { 
          dataField: 'REQUEST_PRO_NO', 
          caption: this.$t('request_production_number'), 
          allowEditing: false 
        },
        { 
          dataField: 'REQUEST_DT', 
          caption: this.$t('req_date'), 
          allowEditing: false,
          dataType: "date"
        },
        { 
          dataField: 'PURCHASER', 
          caption: this.$t('purchaser'), 
          allowEditing: false 
        },
        { 
          dataField: 'CUSTOMER_NM', 
          caption: this.$t('end_customer'), 
          allowEditing: false 
        },
        { 
          dataField: 'PO_NO', 
          caption: this.$t('po_no'), 
          allowEditing: false 
        },
        { 
          dataField: 'RELEASE_DT', 
          caption: this.$t('release_date'), 
          allowEditing: false,
          dataType: "date"
        },
        { 
          dataField: 'ORD_QTY', 
          caption: this.$t('order_quantity'), 
          dataType: 'number',
          formatFloat: 2,
          allowEditing: false 
        },
        { 
          dataField: 'ITEM_CODE', 
          caption: this.$t('item_code'), 
          allowEditing: false 
        },
        { 
          dataField: 'SIZE_CD', 
          caption: this.$t('size'), 
          allowEditing: false 
        },
        { 
          dataField: 'PRINTING', 
          caption: this.$t('printing'), 
          allowEditing: false 
        },
        { 
          dataField: 'CAP_COLOR_CODE', 
          caption: this.$t('cap_color_code'), 
          allowEditing: false 
        },
        
        { 
          dataField: 'BODY_COLOR_CODE', 
          caption: this.$t('body_color_code'), 
          allowEditing: false 
        },
        { 
          dataField: 'UNIT_PRICE_2', 
          caption: this.$t('unit_price_2'), 
          allowEditing: false 
        },
        { 
          dataField: 'AMOUNT', 
          caption: this.$t('amount_2'), 
          allowEditing: false 
        },
        { 
          dataField: 'PLANT', 
          caption: this.$t('plant'), 
          allowEditing: false 
        },
        { 
          dataField: 'SLIP_NO', 
          caption: this.$t('slip_no'), 
          allowEditing: false 
        }
      ]
    },
    headersTwo() {
      return [
        { 
          dataField: 'RQST_NO', 
          caption: this.$t('request_production_number'), 
          allowEditing: false 
        },
        { 
          dataField: 'DELI_DATE', 
          caption: this.$t('release_date'), 
          allowEditing: false,
          dataType: "date"
        },
        { 
          dataField: 'ITEM_CODE', 
          caption: this.$t('item_code'), 
          allowEditing: false 
        },
        { 
          dataField: 'DELI_QTY', 
          caption: this.$t('order_quantity'),
          dataType: 'number',
          formatFloat: 2,
          allowEditing: this.isEditable
        },
        { 
          dataField: 'DECLARATION_NO', 
          caption: this.$t('declaration_no'),
        },
        { 
          dataField: 'DECLARATION_DT', 
          caption: this.$t('declaration_date'), 
          dataType: 'date'
        }
      ]
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*50)/100)
    },
    limitHeight2() {
      return Math.floor((this.formContainerHeight*30)/100)
    }
  },

  watch: {
    selectedSaleOrder(val) {
      if(val) {
        setTimeout(() => {
          const gridTwoDataSource = this.$refs.gridTwo.getDataSource();
          if(gridTwoDataSource.length) {
            if(this.selectedSaleOrder.ORD_QTY === gridTwoDataSource[0].DELI_QTY) {
              this.isEditable = false
            }
            this.isEditable = true;
          }
        }, 500); 
      }
    }
  },

  methods: {
    handleReturnedPartner(data) {
      this.billToPK = `${data.PARTNER_ID}`
      this.billToDisplay = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
    },

    search() {
      this.$refs.gridOne.loadData();
      this.$refs.gridTwo.Clear();
    },

    handleOnRowClick({ data, rowType }) {
      if(rowType === "data") {
        if(data) {
          this.selectedSaleOrder = {...data};
          if(this.selectedSaleOrder.PK) {
            this.$refs.gridTwo.loadData();
          }
        }
      }
    },

    onAction(action) {
      switch (action) {
        case 'add':
          const gridTwoDataSource = this.$refs.gridTwo.getDataSource();
          const lastRecord = gridTwoDataSource[gridTwoDataSource.length - 1];
          const { PK, RQST_NO, ITEM_CODE, DELI_DATE } = lastRecord;
          // 'TSA_SOTAKEOUTD_INST_PK', 'TSA_SALEORDERD_PK', 'RQST_NO', 'TCO_ITEM_PK', 'DELI_DATE', 'ITEM_CODE', 'DELI_QTY', 'DECLARATION_NO', 'DECLARATION_DT'
          this.$refs.gridTwo.addRowStruct({
            PK: "",
            TSA_SOTAKEOUTD_INST_PK: PK,
            TSA_SALEORDERD_PK: this.selectedSaleOrder.PK,
            RQST_NO: RQST_NO,
            TCO_ITEM_PK: "",
            DELI_DATE: DELI_DATE,
            ITEM_CODE: ITEM_CODE,
            DELI_QTY: 0,
            DECLARATION_NO: "",
            DECLARATION_DT: ""
          });
          break;
        case 'save':
          const checked = this.checkOrderQuantity();
          if(checked) {
            this.$refs.gridTwo.saveData();
          }
          break;
        case 'delete':
          this.$refs.gridTwo.deleteRows();
          break;
        case 'undelete':
          this.$refs.gridTwo.unDeleteRows()
          break;
        default:
          break;
      }
    },

    checkOrderQuantity() {
      const gridTwoDataSource = this.$refs.gridTwo.getDataSource();
      if(this.selectedSaleOrder && gridTwoDataSource.length) {
        const { ORD_QTY } = this.selectedSaleOrder;
        const orderDeliQtySum = gridTwoDataSource.reduce((n, {DELI_QTY}) => n + DELI_QTY, 0);
        if(ORD_QTY <= orderDeliQtySum) {
          this.showNotification('danger', 'deli_qty_sum_cannot_bigger_than_order_qty', '');
          return false;
        }
        return true;
      }
    }
  }
}
</script>