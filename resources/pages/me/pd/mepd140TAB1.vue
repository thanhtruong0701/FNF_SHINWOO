<template>
<v-container fluid v-resize="onResize">
  <v-row no-gutters class="pb-2">
    <v-col cols="12">
      <v-card class="pa-2">
        <v-row class="pt-0" dense>
          <v-col md="2">
            <BaseInput  :label="$t('pallet_bc')" v-model="processing_pallet" @keyPressEnter="onCheck('1')"></BaseInput>
          </v-col>
          <v-col md="2">
            <BaseInput  :label="$t('customer')" v-model="customer_name1" readonly></BaseInput>
          </v-col>
          <v-col md="1">
            <BaseInput  :label="$t('po_no')" v-model="po_no1" readonly></BaseInput>
          </v-col>
          <v-col md="1">
            <BaseInput  :label="$t('lot_no')" v-model="lot_no1" readonly></BaseInput>
          </v-col>
          <v-col md="2">
            <BaseInput  :label="$t('item')" v-model="item_name1" readonly></BaseInput>                 
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('box_count')" v-model="txtBoxCount1" number="0" readonly />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('pallet_qty')" v-model="txtPalletQty1" number="0" readonly />
          </v-col>
         <v-col md="1" >   
           <BaseInput  :label="$t('in_out_yn')" v-model="in_out_yn1" readonly></BaseInput>
          </v-col>
          <v-col md="1">   
           <BaseInput  :label="$t('bc_seq')" v-model="bc_seq1" readonly></BaseInput>              
          </v-col>
        </v-row>
        
         <v-row class="pt-0" dense>
           <v-col md="1" class="d-flex justify-begin">                              
              <BaseButton icon_type="add" :btn_text="$t('add_to_delete_list')" @onclick="onAddNew"/>                
              <BaseButton icon_type="add" :btn_text="$t('add_to_internal_list')" @onclick="onAddNew2"/>   
              <BaseButton icon_type="delete" :btn_text="$t('delete_data')" @onclick="onDelete"/>      
            </v-col>
           <v-col md="11" class="d-flex justify-end">
              <BaseDatePicker v-model="SlipDate" default :label="$t('exchange_date')"></BaseDatePicker>                   
              <BaseButton icon_type="confirm" :btn_text="$t('exchange_confirm')" @onclick="onConfirmMerge"/>     
            </v-col>
        
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="8">
      <v-row class="pt-0" dense>
        <v-col md="12">
          <DataGridView
            ref="grdDetail01"          
            select_mode="Single"
            :auto_load="true"
            :max_height="heightGrdDetail"  
            @setDataSource="onAfterLoadChecking"   
            @cellClickData="detailrCellClickData"                      
            sel_procedure="LG_SEL_MEPD140_TAB01_1"
            upd_procedure=""        
            :filter_paras="[this.tlg_pa_packages_pk1]"  
            :update_paras="[
              'PK'
            ]"                  
            :header="[  
            {caption: $t('list_pallet_delete_infor'),alignment: 'center',
                columns: [
                  {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},              
                  {dataField: 'ITEM_BC',caption: this.$t('item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
                  {dataField: 'BC_SEQ',caption: this.$t('bc_seq'), allowEditing: false, alignment: 'center', width: 80},                          
                  {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70, summaryType: 'sum'  },
                  {dataField: 'BOX_COUNT',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70, summaryType: 'sum'},                                                               
                  {dataField: 'IN_OUT_YN',caption: this.$t('in_out_yn'), allowEditing: false, width: 100},
                  {dataField: 'PARTNER_NAME',caption: this.$t('cusstomer'), allowEditing: false, width: 200},
                  {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 100},
                  {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 250},  
                  {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false, alignment: 'center', width: 100},
                  {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, alignment: 'center', width: 100},
                  {dataField: 'WH_ID',caption: this.$t('warehouse_id'), allowEditing: false, alignment: 'center', width: 100},                               
                ],
              },                   
            
            ]"
          />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdDetail04"          
            select_mode="Single"
            :auto_load="true"
            :max_height="heightGrdDetail"  
            @setDataSource="onAfterLoadChecking"   
            @cellClickData="detailrCellClickData"                      
            sel_procedure="LG_SEL_MEPD140_TAB01_1"
            upd_procedure=""        
            :filter_paras="[this.tlg_pa_packages_pk1]"  
            :update_paras="[
              'PK'
            ]"                  
            :header="[  
            {caption: $t('list_pallet_internal_infor'),alignment: 'center',
                columns: [
                  {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},              
                  {dataField: 'ITEM_BC',caption: this.$t('item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
                  {dataField: 'BC_SEQ',caption: this.$t('bc_seq'), allowEditing: false, alignment: 'center', width: 80},                          
                  {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70, summaryType: 'sum'  },
                  {dataField: 'BOX_COUNT',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70, summaryType: 'sum'},                                                               
                  {dataField: 'IN_OUT_YN',caption: this.$t('in_out_yn'), allowEditing: false, width: 100},
                  {dataField: 'PARTNER_NAME',caption: this.$t('cusstomer'), allowEditing: false, width: 200},
                  {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, width: 100},
                  {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 250},  
                  {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false, alignment: 'center', width: 100},
                  {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, alignment: 'center', width: 100},
                  {dataField: 'WH_ID',caption: this.$t('warehouse_id'), allowEditing: false, alignment: 'center', width: 100},                               
                ],
              },                   
            
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="4">
      <v-row class="pt-0" dense>
        <v-col md="12">
          <DataGridView
            ref="grdDetail02"          
            select_mode="MultipleHideBox"
            :auto_load="true"
            :max_height="heightGrdDetai2"  
            @setDataSource="onAfterLoadChecking"                         
            sel_procedure="LG_SEL_MEPD140_TAB01_2"
            upd_procedure=""        
            :filter_paras="[this.tlg_pa_packages_pk0]"  
            :update_paras="[
              'PK'
            ]"                  
            :header="[          
              {caption: $t('list_box_infor_curr_pallet'),alignment: 'center',
                columns: [
                  {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},      
                  {dataField: 'PALLET_ITEM_BC',caption: this.$t('pallet_item_bc'), allowEditing: false, alignment: 'center', width: 100},         
                  {dataField: 'ITEM_BC',caption: this.$t('box_item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
                  {dataField: 'BC_SEQ',caption: this.$t('box_bc_seq'), allowEditing: false, alignment: 'center', width: 80}, 
                  {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70}, 
                  {dataField: 'MAP_MEPD050_YN',caption: this.$t('map_yn_mepd050'), allowEditing: false, alignment: 'center', width: 120},                                                     
                  {dataField: 'MAP_MEPD060_YN',caption: this.$t('map_yn_mepd060'), allowEditing: false, alignment: 'center', width: 120},                   
                  {dataField: 'END_COL',caption: '-', allowEditing: false, alignment: 'center'},                                                                                           
                ],
              },
            ]"
          />
        </v-col>
      </v-row>  
    </v-col>
  
  </v-row>
   <AlertDialog ref="alertDialog" />
  <ConfirmMergeConfirmDialog ref="refConfirmMergeConfirm" :dialogInfo="[$t('do_you_want_make_exchange'),'warning']" @onConfirm="onConfirmMergeMap()" />
  <ConfirmMergeConfirmDialog
                ref="refConfirmDelete"
                :dialogInfo="[$t('do_you_want_delete')]"
                @onConfirm="onDeleteGrid()"
              />
</v-container>
</template>

<script>
import AlertDialog from "@/components/dialog/AlertDialog";
export default {
  name: "pallet-creation-dialog",
  components: {    
    ConfirmMergeConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    AlertDialog,
  },

  props: {},

  data: () => ({
    lstType: [],
    txtBoxCount1: 0,
    txtPalletQty1: 0,
    txtBoxCount2: 0,
    txtPalletQty2: 0,
    txtBoxCount3: 0,
    txtPalletQty3: 0,
    customer: "",
    SlipDate: "",
    mapDateFrom: '', mapDateTo: '', search_pallet: '',
    tlg_pa_packages_pk1: '',customer_name1: '', po_no1: '', lot_no1: '', worker_name: '', item_name1: '', processing_pallet: '', in_out_yn1:'', bc_seq1: '', item_code1: '', out_yn1: '', in_yn1: '',
    tlg_pa_packages_pk0:'',
    lst_packages_pk: '', 
    internal_yn1: '',
    wh_id1: '',
    wh_pk1: '',
  }),
  async created() {
    this.lstType = [{PK: "", TEXT: "All" }, {PK: "Y", TEXT: "Yes" }, {PK: "N", TEXT: "No" }];
  },

  mounted(){
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.35;
    },
    heightGrdDetai2() {
      return this.windowHeight * 0.71;
    },
  },

  methods: {
    detailrCellClickData(data) {     
      this.tlg_pa_packages_pk0 = data.PK;
      this.$refs.grdDetail02.loadData();
      
    },
    onAfterLoadChecking(){
        // var totalQty = 0;
        // var boxNumber = 0;
        
        // var lstData = this.$refs.grdDetail01.getDataSource();
        
        // $.each(lstData, function () {
        //     totalQty += this.QTY;
        //     // if (Number(this.BOX_SEQ) == 1)
        //     // {
        //       boxNumber = boxNumber + 1;
        //     // }
        // });
        // this.txtBoxCount2 = boxNumber ;
        // this.txtPalletQty2 = totalQty;
    },

    onSearch(){
      this.$refs.grdDetail01.loadData();
    },

    onAddNew(){     
     
      let isInsert = 1;
      let errMess = '';
      if (this._hasValue(this.tlg_pa_packages_pk1))
      { 
        if (this.in_yn1 == 'N')     
        {
          isInsert = 0;
          errMess = 'Pallet Not Yes Income';
        }
        else if (this.out_yn1 == 'Y')     
        {
          isInsert = 0;
          errMess = 'Pallet Really Out';
        }
        else if (this.internal_yn1 == 'Y')     
        {
          isInsert = 0;
          errMess = 'Pallet Not Yes Buyer Pallet';
        }
        else
        {
          let selectedData0 = this.$refs.grdDetail01.getDataSource();
          if (selectedData0.length > 0)
          {
            if (selectedData0.findIndex(x => x.PK === this.tlg_pa_packages_pk1) >= 0)
            {          
              isInsert = 0;
              errMess = 'Pallet Really In List';
            } 
            else
            {
              if (selectedData0.findIndex(x => x.ITEM_CODE === this.item_code1) === -1)
              {          
                isInsert = 0;
                errMess = 'Item Not Same';
              } 
              // else
              // {
              //    if (selectedData0.findIndex(x => x.WH_ID === this.wh_id1) === -1)
              //     {          
              //       isInsert = 0;
              //       errMess = 'Warehouse Not Same';
              //     } 
              // }
            }
          }
        }
        if (isInsert == 1)
        {
          let insertRow = {};                     
            insertRow.PK = this.tlg_pa_packages_pk1; 
            insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
            insertRow.ITEM_BC = this.processing_pallet; 
            insertRow.BC_SEQ = this.bc_seq1;                                  
            insertRow.QTY = this.txtPalletQty1;
            insertRow.BOX_COUNT = this.txtBoxCount1;
            insertRow.IN_OUT_YN = this.in_out_yn1 ;
            insertRow.PARTNER_NAME = this.customer_name1;
            insertRow.ITEM_CODE = this.item_code1;
            insertRow.ITEM_NAME = this.item_name1;
            insertRow.LOT_NO = this.lot_no1;
            insertRow.PO_NO = this.po_no1;
            insertRow.WH_ID = this.wh_id1;
                                  
            this.$refs.grdDetail01.addRowStruct(insertRow); 
            
            let selectedData = this.$refs.grdDetail01.getDataSource();
            this.lst_packages_pk = selectedData.map(q => {
                return q["PK"];
              }).join('/');

        }
        else{
          this.$refs.alertDialog.showAlert("warning", "warning", errMess);
        }
      }
    } ,

    onDelete()
    {
      this.$refs.refConfirmDelete.dialogIsShow = true;
    },

    onAddNew2(){          
      let isInsert = 1;
      let errMess = '';
      if (this._hasValue(this.tlg_pa_packages_pk1))
      { 
        if (this.in_yn1 == 'Y')     
        {
          isInsert = 0;
          errMess = 'Pallet Really Income';
        }
        else if (this.out_yn1 == 'Y')     
        {
          isInsert = 0;
          errMess = 'Pallet Really Out';
        }
        else if (this.internal_yn1 == 'N')     
        {
          isInsert = 0;
          errMess = 'Pallet Not Yes Internal Pallet';
        }
        else
        {
          let selectedData0 = this.$refs.grdDetail04.getDataSource();
          if (selectedData0.length > 0)
          {
            if (selectedData0.findIndex(x => x.PK === this.tlg_pa_packages_pk1) >= 0)
            {          
              isInsert = 0;
              errMess = 'Pallet Really In List';
            } 
            else
            {
              if (selectedData0.findIndex(x => x.ITEM_CODE === this.item_code1) === -1)
              {          
                isInsert = 0;
                errMess = 'Item Not Same';
              } 
              // else
              // {
              //    if (selectedData0.findIndex(x => x.WH_ID === this.wh_id1) === -1)
              //     {          
              //       isInsert = 0;
              //       errMess = 'Warehouse Not Same';
              //     } 
              // }
            }
          }
        }
        if (isInsert == 1)
        {
          let insertRow = {};                     
            insertRow.PK = this.tlg_pa_packages_pk1; 
            insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ; 
            insertRow.ITEM_BC = this.processing_pallet; 
            insertRow.BC_SEQ = this.bc_seq1;                                  
            insertRow.QTY = this.txtPalletQty1;
            insertRow.BOX_COUNT = this.txtBoxCount1;
            insertRow.IN_OUT_YN = this.in_out_yn1 ;
            insertRow.PARTNER_NAME = this.customer_name1;
            insertRow.ITEM_CODE = this.item_code1;
            insertRow.ITEM_NAME = this.item_name1;
            insertRow.LOT_NO = this.lot_no1;
            insertRow.PO_NO = this.po_no1;
            insertRow.WH_ID = this.wh_id1;
                                  
            this.$refs.grdDetail04.addRowStruct(insertRow); 
            
            let selectedData = this.$refs.grdDetail04.getDataSource();
            this.lst_packages_pk = selectedData.map(q => {
                return q["PK"];
              }).join('/');
            
  
        }
        else{
          this.$refs.alertDialog.showAlert("warning", "warning", errMess);
        }
      }
    } ,

    onDelete2()
    {
      this.$refs.refConfirmDelete.dialogIsShow = true;
    },

    onDeleteGrid()
    {      
        this.$refs.grdDetail01.Clear();  
        this.$refs.grdDetail02.Clear();             
        this.$refs.grdDetail04.Clear();  
    },

    onCheck(obj){
        if (obj == '1' )
        {
          if (this._hasValue(this.processing_pallet) )
          {
            this.onGetPackageInfor(this.processing_pallet, obj);
          }
        }
       
    },
    async onGetPackageInfor(p_pallet_id, obj){
         
      const dso = {
        type: "list",
        selpro: "LG_SEL_MEPD140_TAB01_1",      
        para: [p_pallet_id],
      };
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        if (obj == '1' )
        {
         this.tlg_pa_packages_pk1 = row[0].PK;
         this.customer_name1 = row[0].PARTNER_NAME;
         this.po_no1 = row[0].PO_NO;
         this.lot_no1 = row[0].LOT_NO;
         this.item_code1 = row[0].ITEM_CODE;
         this.item_name1 = row[0].ITEM_NAME;
         this.txtBoxCount1 = row[0].BOX_COUNT;
         this.txtPalletQty1 = row[0].QTY;
         this.in_out_yn1 = row[0].IN_OUT_YN;
         this.bc_seq1 = row[0].BC_SEQ;
         this.in_yn1 = row[0].IN_YN;
         this.out_yn1 = row[0].OUT_YN;
         this.internal_yn1 = row[0].INTERNAL_YN;
         this.wh_id1 = row[0].WH_ID;
         this.wh_pk1 = row[0].TLG_IN_WAREHOUSE_PK;

         this.tlg_pa_packages_pk0 = row[0].PK;
         this.$refs.grdDetail02.loadData();
        }        
      }
    },

    onConfirmMerge(){
      if (this.$refs.grdDetail01.getDataSource().length <= 1 ) {
        this.$refs.alertDialog.showAlert("warning", "warning", "exchange_pallet_need_two_pallet_or_more");
        return;
      }
      else
      {
        this.$refs.refConfirmMergeConfirm.dialogIsShow = true;
      } 
    },
    async onConfirmMergeMap(){    
      let selectedData1 = this.$refs.grdDetail01.getDataSource();
      let selectedData2 = this.$refs.grdDetail04.getDataSource();
    
      let pks1 = selectedData1.map(q => {
        return q["PK"];
      }).join('/'); 
      let pks2 = selectedData2.map(q => {
        return q["PK"];
      }).join('/');   
      
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD140_TAB01_1",
        para: ['CONFIRM',pks1, pks2, this.SlipDate, ''],
      };
      let row = await this._dsoCall(dso, 'confirm', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        //this.$refs.grdDetail01.loadData();
        //this.onGetPackageInfor(this.processing_pallet, '1'); 
        this.$refs.grdDetail01.Clear();              
        this.$refs.grdDetail02.Clear();              
        this.$refs.grdDetail04.Clear();              
      }
    },

  },
};
</script>