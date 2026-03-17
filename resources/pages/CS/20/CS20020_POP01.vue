<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="free-item-dialog" max-width="1400" v-model="dialogIsShow">
      <v-card >
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("scope_of_work") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container >
            <v-row align="center" justify="space-between" no-gutters >
               <v-col md="12" class="pa-2">
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                                                                                                 
                                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                              </v-row>                                                                                                  
               </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters >
               <v-col md="12" class="pa-2">
                  <BaseTextarea rows="25" :label="$t('scope_of_work')" v-model="P_DESCRIPTION" />
              </v-col>
            </v-row>
                    
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    </div>
</template>

<script>

export default {
  components: {  },
  data: () => ({
    toggleForm: "1",
    dialogIsShow: false,
    P_TLG_CONTRACT_D_PK: "",
    P_COL_NAME: "",
    P_DESCRIPTION: ""    
  }),
  watch: {
    dialogIsShow(val) {
      if(val === false) {
        this.$emit('onCloseDialog')
      }else{   
        this.CW_SEL_CS20020_POP01_1();
       }
    },
  },
  mounted(){
    
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    heightLeft() { return 800 },
   
  },
  created() {
    console.log('created - paras Item Info Create 11')  
  },
  methods: {
    onClickButton(obj){
      switch(obj){
        case 'btnSearch': 
            this.CW_SEL_CS20020_POP01_1();        
          break; 
        case 'btnSave':
              this.CW_UPD_CS20020_POP01_1('');
          break;
      }
    },
    async CW_UPD_CS20020_POP01_1(action) {
      const dso = {
        type: "process",
        updpro: "CW_UPD_CS20020_POP01_1",
        para: [action,this.P_TLG_CONTRACT_D_PK,this.P_COL_NAME, this.P_DESCRIPTION],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
      }
    },
    async CW_SEL_CS20020_POP01_1() {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS20020_POP01_1",
        para: [this.P_TLG_CONTRACT_D_PK,this.P_COL_NAME],
      };
      let result = await this._dsoCall(dso, "select", false);
      console.log(result);
      if (result.length > 0) {
        this.P_DESCRIPTION = result[0].DESCRIPTION;
      }     
    },
    hasValueContain(value){
      if(!this._hasValue(value)){
        return "";
      }
      return value;
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
      //this.dataGrid1 = [];
      //this.dataGrid2 = [];
    }
    
  }
}
</script>
