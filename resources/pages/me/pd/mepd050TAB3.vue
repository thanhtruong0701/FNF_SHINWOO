<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="1">
      <BaseDatePicker v-model="mapDateFrom" default :label="$t('date_from')"></BaseDatePicker>
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="mapDateTo" default :label="$t('date_to')"></BaseDatePicker>
    </v-col>
    <v-col md="2">
      <BaseInput  :label="$t('customer')" v-model="customer_name"></BaseInput>
    </v-col>
    <v-col md="2">
      <BaseInput  :label="$t('so_po_no')" v-model="searchNo"></BaseInput>
    </v-col>
     <v-col md="2">
      <BaseInput  :label="$t('worker')" v-model="worker_name"></BaseInput>
    </v-col>
    <v-col md="2">
      <BaseInput  :label="$t('item')" v-model="item_name"></BaseInput>                 
    </v-col>
    <v-col md="1">
      <BaseCheckbox :label="$t('unfulfilled_internal_box')" true-value="Y" false-value="N" v-model="unful_box" /> 
    </v-col>
    <v-col md="1" class="d-flex justify-end">              
      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
   
    <v-col md="2">
      <BaseInput  :label="$t('processing_box')" v-model="processing_box"></BaseInput>
    </v-col>
     <v-col md="2">
      <BaseInput  :label="$t('processing_pallet')" v-model="processing_pallet"></BaseInput>
    </v-col>
    <v-col md="2">
      <BaseInput  :label="$t('buyer_internal_box')" v-model="buyer_box"></BaseInput>
    </v-col>             
    <v-col md="2">
      <BaseInput  :label="$t('buyer_internal_pallet')" v-model="buyer_pallet"></BaseInput>
    </v-col>
     
       
     <v-col md="1">
      <BaseInput :label="$t('mapped_internal_box')" v-model="txtMapBoxNumber02" number="0" readonly />
    </v-col>
    <v-col md="1">
      <BaseInput :label="$t('mapped_internal_qty')" v-model="txtMapBoxQty02" number="0" readonly />
    </v-col>
    <v-col md="1">
     
    </v-col>
    <v-col md="1" class="d-flex justify-end">              
      <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete"/>
    </v-col>
   
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdChecking01"          
        select_mode="Multiple"
        :auto_load="true"
        :max_height="heightGrdDetail" 
        @setDataSource="onAfterLoadChecking"                     
        sel_procedure="LG_SEL_MEPD050_TAB03_1_NOCACHE"
        upd_procedure="LG_UPD_MEPD050_TAB03_1"
        :filter_paras="[this.mapDateFrom, this.mapDateTo, this.customer_name, this.searchNo, this.worker_name, this.item_name, this.processing_box, this.buyer_box, this.processing_pallet, this.buyer_pallet, this.unful_box ]" 
        :update_paras="[
          'PK'
        ]"                  
        :header="[
          {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false},
          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center'},
          {dataField: 'MAP_DATE',caption: this.$t('date'), allowEditing: false, alignment: 'center', dataType: 'date'},
          {dataField: 'BUYER_PALLET',caption: this.$t('internal_pallet'), allowEditing: false, alignment: 'center', },
          {dataField: 'BUYER_ITEM_BC',caption: this.$t('buyer_internal_box'), allowEditing: false, alignment: 'center', },
          {dataField: 'BUYER_BOX_QTY',caption: this.$t('buyer_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
          {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
          {dataField: 'INT_ITEM_BC',caption: this.$t('processing_box'), allowEditing: false, alignment: 'center'},
          {dataField: 'INT_PALLET',caption: this.$t('processing_pallet'), allowEditing: false, alignment: 'center'},
          {dataField: 'CAVITY_CODE',caption: this.$t('cavity_code'), allowEditing: false, alignment: 'center'},                    
          {dataField: 'INT_BOX_QTY',caption: this.$t('processing_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0},
          {dataField: 'INT_REMAIN_QTY',caption: this.$t('remain_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0},
          {dataField: 'INT_MAP_QTY',caption: this.$t('mapped_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, visible: false},                                                          
          {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false},
          {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},
          {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, alignment: 'center'},
          {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false},
          {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, alignment: 'center'},
          {dataField: 'SCAN_DT',caption: this.$t('scan_time'), allowEditing: false},
        ]"
      />
    </v-col>
  </v-row>
  <DeleteMapConfirmDialog ref="refDeleteMapConfirm" :dialogInfo="[$t('do_you_want_delete_map'),'warning']" @onConfirm="onDeleteMap()" />  
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {    
    DeleteMapConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  props: {},

  data: () => ({
    txtMapBoxNumber02: 0,
    txtMapBoxQty02: 0,
    customer: "",

    mapDateFrom: '', mapDateTo: '', customer_name: '', searchNo: '', worker_name: '', item_name: '', processing_box: '', buyer_box: '', processing_pallet: '', buyer_pallet: '', unful_box: "N",
  }),
  async created() {
  },

  mounted(){
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.65;
    },
  },

  methods: {
    onAfterLoadChecking(){
        var totalQty = 0;
        var boxNumber = 0;
        
        var lstData = this.$refs.grdChecking01.getDataSource();
        
        $.each(lstData, function () {
            totalQty += this.MAP_QTY;
            if (Number(this.BOX_SEQ) == 1)
            {
              boxNumber = boxNumber + 1;
            }
        });
        this.txtMapBoxNumber02 = boxNumber ;
        this.txtMapBoxQty02 = totalQty;
    },

    onSearch()
    {
      this.$refs.grdChecking01.loadData();
    },
    onDelete()
    {
      if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
            this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_delete");
            return;
          }
          else
          {
            this.$refs.refDeleteMapConfirm.dialogIsShow = true;
          } 
      
    },
    async onDeleteMap()
    {
  
      let selectedData = this.$refs.grdChecking01.getSelectRowsData();

      let pks = selectedData.map(q => {
        return q["PK"];
      }).join('/');
     
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD050_TAB03_1",
        para: ['DELETE',pks],
      };
      let row = await this._dsoCall(dso, 'delete', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        this.$refs.grdChecking01.loadData();
      }
    },
  },
};
</script>