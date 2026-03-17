<template>
<DefaultLayout
    ref="masterLayout"
    :title-detail="$t('')"
  >
  <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton
          icon_type="search"
          :btn_text="$t('search')"
          @onclick="masterSearch"
        />
        <BaseButton
          icon_type="save"
          :btn_text="$t('save')"
          @onclick="masterSave"
        />
        
        <BaseButton
          icon_type="print"
          :btn_text="$t('print')"
          @onclick="onPrint(1)"
        />    
        <BaseButton
          icon_type="sync"
          :btn_text="$t('refresh')"
          @onclick="masterSys"
        />
        <BaseButton
          icon_type="set"
          :btn_text="$t('data_management')"
          @onclick="masterSetup"
        />
        
      </v-row>
    </template>


   <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col16Layout>
          <BaseDatePicker :label="$t('order_date_from')" v-model="fORDER_DATE_FROM" today/>
        </Col16Layout>
         <Col16Layout>
          <BaseDatePicker :label="$t('order_date_to')" v-model="fORDER_DATE_TO"  today/>
        </Col16Layout>

        <Col16Layout>
          <BaseSelect :label="$t('type')" v-model="fTYPE"
                        :lstData="lstTYPE" item-text="CODE_NM" item-value="CODE" :text_all="$t('all')"/>
        </Col16Layout>
         <Col16Layout>
          <BaseInput v-model="fINVOICENO" :label="$t('invoice_no')" />
        </Col16Layout>
         <Col16Layout>
          <BaseInput v-model="fITEM" :label="$t('item')" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fPONO" :label="$t('po_no')" />
        </Col16Layout>
        
      </v-row>
    </template>

    <template v-slot:masterActionMore>
      <v-row :disabled="isProcessing">
        <Col16Layout>
            <BaseSelect :label="$t('trans_type_1')" v-model="type1"
                        :lstData="lstType1" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('trans_type_1')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
         <Col16Layout>
         <BaseSelect :label="$t('trans_type_2')" v-model="type2"
                        :lstData="lstType2" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('trans_type_2')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>

        <Col16Layout>
          <BaseSelect :label="$t('trans_type_3')" v-model="type3"
                        :lstData="lstType3" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('trans_type_3')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
         <Col16Layout>
          <BaseSelect :label="$t('trans_type_4')" v-model="type4"
                        :lstData="lstType4" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('trans_type_4')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
       
        
      </v-row>
      <v-row>
        <Col16Layout>
          <BaseSelect :label="$t('sender')" v-model="sender"
                        :lstData="lstSender" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('sender')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
         <Col16Layout>
          <BaseSelect :label="$t('tonnage')" v-model="tonnage"
                        :lstData="lstTonnage" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('tonnage')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
         <Col16Layout>
          <BaseSelect :label="$t('team')" v-model="team"
                        :lstData="lstTeam" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('team')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
         <Col16Layout>
          <BaseSelect :label="$t('cost_by_samil')" v-model="cost"
                        :lstData="lstCost" item-text="CODE_NM" item-value="CODE" text_all="---">
                        <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('cost')"
                          />  
                        </template>
                        
            </BaseSelect>
        </Col16Layout>
          <Col16Layout>
          <BaseInput v-model="carNumber" :label="$t('car_number')" >
            <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('car_number')"
                          />  
                        </template>
          </BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="note" :label="$t('note')"  >
            <template v-slot:append>
                          <BaseButton
                            icon_type="set"
                            :btn_text="$t('set')"
                            onlyIcon
                            @onclick="onSet('note')"
                          />  
                        </template>
          </BaseInput>
        </Col16Layout>
      </v-row>
    </template>


    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView
        ref="grdMaster"
        :header="[
          { dataField: 'PK', caption: $t('pk'), allowEditing: false ,visible: false},
          { dataField: 'DETAIL_PK', caption: $t('detail_pk'), allowEditing: false  ,visible: false},
          { dataField: 'COM_INV_NO', caption: $t('com_invoice_no'), allowEditing: false , allowMerge: true },
          { dataField: 'INV_DATE', caption: $t('invoice_date'), allowEditing: false , dataType:'date', allowMerge: true },
          { dataField: 'SHORT_NM', caption: $t('for_account'), allowEditing: false , allowMerge: true },
          { dataField: 'CONSIGNEE_NAME', caption: $t('consignee'), allowEditing: false, allowMerge: true },
          { dataField: 'SALE_TEAM', caption: $t('sale_team'), allowEditing: false, allowMerge: true },
          { dataField: 'SALE_PIC', caption: $t('sale_pic'), allowEditing: false , allowMerge: true },
          { dataField: 'PO_NO', caption: $t('po_no'), allowEditing: false , allowMerge: true },
          { dataField: 'ITEM_NAME', caption: $t('item_name'), allowEditing: false , allowMerge: true },
         
          { dataField: 'COLOR_NAME', caption: $t('color_name'), allowEditing: false , allowMerge: true },
          { dataField: 'UNIT', caption: $t('unit'), allowEditing: false , allowMerge: true},
          { dataField: 'TOTAL_QTY', caption: $t('total_qty'), allowEditing: false , formatFloat:2},
          { dataField: 'QTY', caption: $t('qty'), allowEditing: false ,formatFloat:2},
          { dataField: 'TOTAL_ROLL_QTY', caption: $t('total_roll_qty'), allowEditing: false ,formatFloat:0},
          { dataField: 'ROLL_QTY', caption: $t('roll_qty'), allowEditing: false ,formatFloat:0},
          { dataField: 'TOTAL_ROLL_WEIGHT', caption: $t('total_roll_weight'), allowEditing: false ,formatFloat:2},
          { dataField: 'ROLL_WEIGHT', caption: $t('roll_weight'), allowEditing: false ,formatFloat:2},
          { dataField: 'DELI_NO', caption: $t('delo_no'), allowEditing: false },
          { dataField: 'DELI_DATE', caption: $t('deli_date'), allowEditing: false , dataType: 'date'},
          { dataField: 'CRT_DT', caption: $t('crt_date'), allowEditing: false ,dataType:'date'},
          { dataField: 'CRT_BY', caption: $t('crt_by'), allowEditing: false },
          { dataField: 'TM_SENDER_NM', caption: $t('sender_nm'), allowEditing: false },
          { dataField: 'TM_SENDER', caption: $t('sender'), allowEditing: false  ,visible: false},
          { dataField: 'TM_TONNAGE_NM', caption: $t('tonnage_nm'), allowEditing: false },
          { dataField: 'TM_TONNAGE', caption: $t('tonnage'), allowEditing: false ,visible: false },
          { dataField: 'TM_CAR_NUMBER', caption: $t('car_number'), allowEditing: false },
          { dataField: 'TM_COST_SAMIL_YN', caption: $t('cost_by_samil'), allowEditing: false , dataType:'checkbox'},
          { dataField: 'TM_DELIVERY_TIME', caption: $t('delivery_time'), allowEditing: false ,dataType:'date'},
          { dataField: 'TM_CHARGER', caption: $t('charger'), allowEditing: false },
          { dataField: 'TM_TEAM_NM', caption: $t('team_nm'), allowEditing: false },
          { dataField: 'TM_TEAM', caption: $t('team'), allowEditing: false  ,visible: false},
          { dataField: 'TM_TRANS_TYPE_1_NM', caption: $t('trans_type_1_nm'), allowEditing: false },
          { dataField: 'TM_TRANS_TYPE_1', caption: $t('trans_type_1'), allowEditing: false  ,visible: false},
          { dataField: 'TM_TRANS_TYPE_2_NM', caption: $t('trans_type_2_nm'), allowEditing: false },
          { dataField: 'TM_TRANS_TYPE_2', caption: $t('trans_type_2'), allowEditing: false  ,visible: false},
          { dataField: 'TM_TRANS_TYPE_3_NM', caption: $t('trans_type_3_nm'), allowEditing: false },
          { dataField: 'TM_TRANS_TYPE_3', caption: $t('trans_type_3'), allowEditing: false  ,visible: false},
          { dataField: 'TM_TRANS_TYPE_4_NM', caption: $t('trans_type_4_nm'), allowEditing: false },
          { dataField: 'TM_TRANS_TYPE_4', caption: $t('trans_type_4'), allowEditing: false  ,visible: false},
          { dataField: 'TM_NOTE', caption: $t('note'), allowEditing: false },
        ]"
        select_mode='Multiple'
        sel_procedure="LG_SEL_9660010_NOCACHE"
        :filter_paras="[
          fORDER_DATE_FROM,
          fORDER_DATE_TO,
          fTYPE,
          fINVOICENO,
          fITEM,
          fPONO
        ]"
        upd_procedure="LG_UPD_9660010"
        :update_paras="[ 
                                'PK'    ,
                                'TM_SENDER',      
                                'TM_TONNAGE',      
                                'TM_CAR_NUMBER',  
                                'TM_COST_SAMIL_YN',     
                                'TM_DELIVERY_TIME',
                                'TM_CHARGER',
                                'TM_TEAM',
                                'TM_TRANS_TYPE_1',
                                'TM_TRANS_TYPE_2',
                                'TM_TRANS_TYPE_3',
                                'TM_TRANS_TYPE_4',
                                'TM_NOTE'
                                ]"
        :max_height="DataLayout.masterBodyHeight"
        @is_process="isProcessing = $event"

      />
    </template>
</DefaultLayout>
 
</template>


<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";

export default {
  layout: "default",
  components: {
     DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
  },

  data: () => ({
 

    fORDER_DATE_FROM: '',
    fORDER_DATE_TO:'',
    fTYPE: '',
    lstTYPE: [],
    fINVOICENO:'',
    fITEM:'',
    fPONO:'',

    type1: '',
    lstType1: [],
    type2: '',
    lstType2: [],
    type3: '',
    lstType3: [],
    type4: '',
    lstType4: [],

    sender: '',
    lstSender: [],

    tonnage: '',
    lstTonnage: [],

    team: '',
    lstTeam: [],

    cost: '',
    lstCost: [],

    carNumber: '',
    note: ''



  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },

  created() {
    
  },
  mounted() {
    this.onFirstCall();
  },
  watch: {
    
  },

  methods: {
    async onFirstCall() {
      this.isProcessing = true 
      //STTMFDSTHUNG0001_S_LST
      //LG_LOGISTIC_CODE_PARA_N
      this.lstTYPE = await this.getLogisticCode( 'LGTM01','','','','TYPE','',''   );
      this.lstType1 = await this.getLogisticCode( 'LGTM01','','','','TRANSTYPE1','',''   );
      this.lstType2 = await this.getLogisticCode( 'LGTM01','','','','TRANSTYPE2','',''   );
      this.lstType3 = await this.getLogisticCode( 'LGTM01','','','','TRANSTYPE3','',''   );
      this.lstType4 = await this.getLogisticCode( 'LGTM01','','','','TRANSTYPE4','',''   );
      this.lstSender = await this.getLogisticCode( 'LGTM01','','','','SENDER','',''   );
      this.lstTonnage = await this.getLogisticCode( 'LGTM01','','','','TONNAGE','',''   );
      this.lstTeam = await this.getLogisticCode( 'LGTM01','','','','TEAM','',''   );
      this.lstCost = await this.getLogisticCode( 'LGTM01','','','','COSTBYSAMIL','',''   );
      this.isProcessing = false 
    },

   async getLogisticCode(groupID,Num1,Num2,Num3,Cha1,Cha2,Cha3){

      const dso = {
        type: "list",
        selpro: "LG_LOGISTIC_CODE_PARA_N",
        para: [groupID,Num1,Num2,Num3,Cha1,Cha2,Cha3]
      };
      
      let data = await this._dsoCall(dso, "select", false);
      if(data){
        return data
      }

      return []
    },

    masterSearch(){
      this.$refs.grdMaster.loadData()
    },

    masterSave(){
      this.$refs.grdMaster.saveData()
    },

    onPrint(key){
       this.$refs.grdMaster.exportToExcelDefault()
    },

    masterSys(){
      this.$refs.grdMaster.loadData()
    },

    masterSetup(){

    },

    onSet(key){
      var idx = -1;
      switch(key){
        
        case 'trans_type_1':
         idx = this.lstType1.findIndex(
              (x) => x["CODE"]== this.type1
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_1','') 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_1_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_1',this.type1) 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_1_NM',this.lstType1[idx]['CODE_NM'] )
            }
          break;
        case 'trans_type_2':
           idx = this.lstType2.findIndex(
              (x) => x["CODE"]== this.type2
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_2','') 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_2_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_2',this.type2) 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_2_NM',this.lstType2[idx]['CODE_NM'] )
            }
          break;
        case 'trans_type_3':
           idx = this.lstType3.findIndex(
              (x) => x["CODE"]== this.type3
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_3','') 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_3_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_3',this.type3) 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_3_NM',this.lstType3[idx]['CODE_NM'] )
            }
          break;
          case 'trans_type_4':
           idx = this.lstType4.findIndex(
              (x) => x["CODE"]== this.type4
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_4','') 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_4_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_4',this.type4) 
                this.$refs.grdMaster.setCellSelected('TM_TRANS_TYPE_4_NM',this.lstType4[idx]['CODE_NM'] )
            }
          break; 
          case 'sender':
           idx = this.lstSender.findIndex(
              (x) => x["CODE"]== this.sender
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_SENDER','') 
                this.$refs.grdMaster.setCellSelected('TM_SENDER_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_SENDER',this.sender) 
                this.$refs.grdMaster.setCellSelected('TM_SENDER_NM',this.lstSender[idx]['CODE_NM'] )
            }
          break; 
           case 'tonnage':
           idx = this.lstTonnage.findIndex(
              (x) => x["CODE"]== this.tonnage
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_TONNAGE','') 
                this.$refs.grdMaster.setCellSelected('TM_TONNAGE_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_TONNAGE',this.tonnage) 
                this.$refs.grdMaster.setCellSelected('TM_TONNAGE_NM',this.lstTonnage[idx]['CODE_NM'] )
            }
          break; 
          case 'team':
           idx = this.lstTeam.findIndex(
              (x) => x["CODE"]== this.team
            );

            if(idx < 0 ){
                this.$refs.grdMaster.setCellSelected('TM_TEAM','') 
                this.$refs.grdMaster.setCellSelected('TM_TEAM_NM','' )
            }else{
                this.$refs.grdMaster.setCellSelected('TM_TEAM',this.team) 
                this.$refs.grdMaster.setCellSelected('TM_TEAM_NM',this.lstTeam[idx]['CODE_NM'] )
            }
          break; 
           case 'cost':
          
           this.$refs.grdMaster.setCellSelected('TM_COST_SAMIL_YN', this.cost) 

            
          break; 
           case 'car_number':
          
           this.$refs.grdMaster.setCellSelected('TM_CAR_NUMBER', this.carNumber) 

            
          break; 
           case 'note':
          
           this.$refs.grdMaster.setCellSelected('TM_NOTE', this.note) 

            
          break; 
      }
    }
    
  },

  


};
</script> 
<style scoped>

</style>
