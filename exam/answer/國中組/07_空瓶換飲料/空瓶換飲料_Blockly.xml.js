window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">零用錢</variable>
    <variable id="var_2">價錢</variable>
    <variable id="var_3">換瓶數</variable>
    <variable id="var_4">總瓶數</variable>
    <variable id="var_5">剩下的錢</variable>
    <variable id="var_6">空瓶</variable>
    <variable id="var_7">換到瓶數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">零用錢</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="javascript_data_input_scratch" id="blk_input5">
            <value name="TEXT">
              <shadow type="text_noquotes" id="shd6">
                <field name="TEXT"></field>
              </shadow>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set8">
                <field name="VAR" id="var_2">價錢</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="javascript_data_input_scratch" id="blk_input9">
                    <value name="TEXT">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT"></field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set12">
                        <field name="VAR" id="var_3">換瓶數</field>
                        <value name="VALUE">
                          <block type="javascript_data_input_get_scratch" id="blk_answer11"></block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set13">
                            <field name="VAR" id="var_4">總瓶數</field>
                            <value name="VALUE">
                              <block type="math_round" id="blk_round14">
                                <field name="OP">ROUNDDOWN</field>
                                <value name="NUM">
                                  <shadow type="math_number" id="shd15">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith16">
                                    <field name="OP">DIVIDE</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd17">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get18">
                                        <field name="VAR" id="var_1">零用錢</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get20">
                                        <field name="VAR" id="var_2">價錢</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set21">
                                <field name="VAR" id="var_5">剩下的錢</field>
                                <value name="VALUE">
                                  <block type="math_modulo" id="blk_mod22">
                                    <value name="DIVIDEND">
                                      <shadow type="math_number" id="shd23">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get24">
                                        <field name="VAR" id="var_1">零用錢</field>
                                      </block>
                                    </value>
                                    <value name="DIVISOR">
                                      <shadow type="math_number" id="shd25">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get26">
                                        <field name="VAR" id="var_2">價錢</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_local" id="blk_set27">
                                    <field name="VAR" id="var_6">空瓶</field>
                                    <value name="VALUE">
                                      <block type="variables_get" id="blk_get28">
                                        <field name="VAR" id="var_4">總瓶數</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="controls_whileUntil" id="blk_while29">
                                        <field name="MODE">WHILE</field>
                                        <value name="BOOL">
                                          <block type="logic_compare" id="blk_cmp30">
                                            <field name="OP">GTE</field>
                                            <value name="A">
                                              <block type="variables_get" id="blk_get31">
                                                <field name="VAR" id="var_6">空瓶</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="variables_get" id="blk_get32">
                                                <field name="VAR" id="var_3">換瓶數</field>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <statement name="DO">
                                          <block type="variables_set_local" id="blk_set33">
                                            <field name="VAR" id="var_7">換到瓶數</field>
                                            <value name="VALUE">
                                              <block type="math_round" id="blk_round34">
                                                <field name="OP">ROUNDDOWN</field>
                                                <value name="NUM">
                                                  <shadow type="math_number" id="shd35">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith36">
                                                    <field name="OP">DIVIDE</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd37">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get38">
                                                        <field name="VAR" id="var_6">空瓶</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd39">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get40">
                                                        <field name="VAR" id="var_3">換瓶數</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="math_change" id="blk_chg41">
                                                <field name="VAR" id="var_4">總瓶數</field>
                                                <value name="DELTA">
                                                  <shadow type="math_number" id="shd42">
                                                    <field name="NUM">1</field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get43">
                                                    <field name="VAR" id="var_7">換到瓶數</field>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="variables_set_local" id="blk_set44">
                                                    <field name="VAR" id="var_6">空瓶</field>
                                                    <value name="VALUE">
                                                      <block type="math_arithmetic" id="blk_arith45">
                                                        <field name="OP">ADD</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd46">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="math_modulo" id="blk_mod47">
                                                            <value name="DIVIDEND">
                                                              <shadow type="math_number" id="shd48">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get" id="blk_get49">
                                                                <field name="VAR" id="var_6">空瓶</field>
                                                              </block>
                                                            </value>
                                                            <value name="DIVISOR">
                                                              <shadow type="math_number" id="shd50">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get" id="blk_get51">
                                                                <field name="VAR" id="var_3">換瓶數</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd52">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get" id="blk_get53">
                                                            <field name="VAR" id="var_7">換到瓶數</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </statement>
                                        <next>
                                          <block type="javascript_data_output" id="blk_output54">
                                            <value name="TEXT">
                                              <shadow type="text" id="shd55">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get56">
                                                <field name="VAR" id="var_4">總瓶數</field>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output" id="blk_output57">
                                                <value name="TEXT">
                                                  <shadow type="text" id="shd58">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get59">
                                                    <field name="VAR" id="var_5">剩下的錢</field>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_output" id="blk_output60">
                                                    <value name="TEXT">
                                                      <shadow type="text" id="shd61">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get62">
                                                        <field name="VAR" id="var_6">空瓶</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
